// Viewed Marker: private "viewed" checkboxes for PR / issue lists.
// State lives in chrome.storage.local only; nothing is sent to GitHub.
(() => {
  const ITEM_PATH = /^\/([^/]+)\/([^/]+)\/(?:pull|issues)\/(\d+)$/;
  // Title links of list rows only: the current list UI, then the older markup.
  // Anything looser also matches PR references in commit lists and timelines.
  const TITLE_LINKS = [
    'a[data-testid$="listitem-title-link"]',
    '.js-issue-row a[id^="issue_"]',
  ];
  const ROWS = 'li, [role="listitem"], .js-issue-row';
  // The title on a PR / issue page. GitHub serves several page layouts.
  const PAGE_TITLE = [
    'h1 [data-testid="issue-title"]',
    'h1 > [class*="markdownTitle"]',
    'h1 > .markdown-title',
    'h1 .js-issue-title',
  ].join(',');

  let viewed = {}; // { "owner/repo#123": { at: <ms when marked> } }
  let hideViewed = false;
  let updatedAt = new Map(); // key -> ISO string, read from data embedded in the page
  let parsedScripts = new WeakSet();
  let timer = null;

  const keyFromPath = (path) => {
    const m = ITEM_PATH.exec(path);
    return m ? `${m[1]}/${m[2]}#${m[3]}`.toLowerCase() : null;
  };

  const keyFromLink = (a) =>
    a.host === location.host ? keyFromPath(a.pathname) : null;

  // GitHub embeds the list data as JSON on a full page load. Collect updatedAt
  // from it so a row can be flagged when it changed after being marked.
  function collectUpdatedAt() {
    const scripts = document.querySelectorAll(
      'script[type="application/json"][data-target$="embeddedData"]'
    );
    for (const s of scripts) {
      if (parsedScripts.has(s)) continue;
      parsedScripts.add(s);
      try {
        walk(JSON.parse(s.textContent));
      } catch {
        // Not JSON we understand: rows simply get no "updated" flag.
      }
    }
  }

  function walk(node) {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      for (const n of node) walk(n);
      return;
    }
    if (typeof node.updatedAt === 'string' && Number.isInteger(node.number)) {
      const key = keyFromData(node);
      if (key) updatedAt.set(key, node.updatedAt);
    }
    for (const k in node) walk(node[k]);
  }

  function keyFromData(node) {
    for (const f of ['permalink', 'url', 'resourcePath']) {
      if (typeof node[f] !== 'string') continue;
      // A URL that is not a PR / issue means this is some other numbered
      // object (milestone, workflow run): do not file it under an issue key.
      try {
        return keyFromPath(new URL(node[f], location.origin).pathname);
      } catch {
        return null;
      }
    }
    const repo =
      node.repoNameWithOwner ||
      (node.repository && node.repository.nameWithOwner);
    return typeof repo === 'string'
      ? `${repo}#${node.number}`.toLowerCase()
      : null;
  }

  function stateOf(key) {
    const entry = viewed[key];
    if (!entry) return '';
    const upd = updatedAt.get(key);
    return upd && Date.parse(upd) > entry.at ? 'stale' : 'viewed';
  }

  function setAttr(el, name, value) {
    if (el.getAttribute(name) !== value) el.setAttribute(name, value);
  }

  function paint(btn, state) {
    setAttr(btn, 'data-ghv', state);
    setAttr(btn, 'aria-pressed', state ? 'true' : 'false');
    setAttr(
      btn,
      'title',
      state === 'stale'
        ? 'Updated since you viewed it. Click to mark as viewed again.'
        : state === 'viewed'
          ? 'Viewed (only you can see this). Click to unmark.'
          : 'Mark as viewed (only you can see this)'
    );
  }

  function makeButton(key) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ghv-toggle';
    btn.dataset.ghvKey = key;
    return btn;
  }

  // GitHub re-renders a row as soon as it is pressed, which can replace the
  // button between press and release so that no click ever reaches it. Act on
  // the press itself, and keep the click only for keyboard activation.
  function onPress(e) {
    const btn = e.target instanceof Element && e.target.closest('.ghv-toggle');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'pointerdown' ? e.button === 0 : e.detail === 0) {
      toggle(btn.dataset.ghvKey);
    }
  }

  function toggle(key) {
    if (stateOf(key) === 'viewed') delete viewed[key];
    else viewed[key] = { at: Date.now() };
    chrome.storage.local.set({ viewed });
    scan();
  }

  function scanRows() {
    const seenRows = new Set();
    for (const selector of TITLE_LINKS) {
      for (const a of document.querySelectorAll(selector)) {
        const key = keyFromLink(a);
        if (!key || a.closest('.markdown-body')) continue;
        const row = a.closest(ROWS);
        if (!row || seenRows.has(row)) continue;
        seenRows.add(row);

        let btn = a.previousElementSibling;
        if (btn && !btn.classList.contains('ghv-toggle')) btn = null;
        if (btn && btn.dataset.ghvKey !== key) {
          btn.remove();
          btn = null;
        }
        if (!btn) {
          btn = makeButton(key);
          a.before(btn);
        }
        const state = stateOf(key);
        paint(btn, state);
        setAttr(row, 'data-ghv-row', state);
      }
    }
  }

  // On a PR / issue page: a checkbox in front of the title, like in the lists.
  // If the title cannot be found, fall back to a floating button.
  function scanItemPage() {
    const key = keyFromPath(
      location.pathname.replace(/\/(files|commits|checks|changes)(\/.*)?$/, '')
    );
    const title = key ? document.querySelector(PAGE_TITLE) : null;
    let inline = document.querySelector('.ghv-title-toggle');
    let floating = document.querySelector('.ghv-page-toggle');

    if (
      inline &&
      (!title || inline.dataset.ghvKey !== key || inline.nextElementSibling !== title)
    ) {
      inline.remove();
      inline = null;
    }
    if (floating && (!key || title || floating.dataset.ghvKey !== key)) {
      floating.remove();
      floating = null;
    }
    if (!key) return;

    const state = stateOf(key);
    if (title) {
      if (!inline) {
        inline = makeButton(key);
        inline.classList.add('ghv-title-toggle');
        title.before(inline);
      }
      paint(inline, state);
      return;
    }
    if (!floating) {
      floating = makeButton(key);
      floating.classList.add('ghv-page-toggle');
      document.body.append(floating);
    }
    paint(floating, state);
    const label = state ? 'Viewed' : 'Mark viewed';
    if (floating.textContent !== label) floating.textContent = label;
  }

  function scan() {
    collectUpdatedAt();
    scanRows();
    scanItemPage();
    document.documentElement.classList.toggle('ghv-hide-viewed', hideViewed);
  }

  // Throttled, not debounced: a page that keeps mutating still gets scanned.
  function schedule() {
    if (timer) return;
    timer = setTimeout(() => {
      timer = null;
      scan();
    }, 150);
  }

  chrome.storage.local.get({ viewed: {}, hideViewed: false }, (data) => {
    viewed = data.viewed;
    hideViewed = data.hideViewed;
    scan();
    // GitHub swaps page content without a reload, so keep re-applying.
    new MutationObserver(schedule).observe(document.body, {
      childList: true,
      subtree: true,
    });
    document.addEventListener('turbo:load', schedule);
    for (const type of ['pointerdown', 'mousedown', 'click']) {
      document.addEventListener(type, onPress, true);
    }
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local') return;
    if (changes.viewed) viewed = changes.viewed.newValue || {};
    if (changes.hideViewed) hideViewed = !!changes.hideViewed.newValue;
    scan();
  });
})();
