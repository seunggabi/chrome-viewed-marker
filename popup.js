const $ = (id) => document.getElementById(id);
const say = (msg) => { $('status').textContent = msg; };

function refresh() {
  chrome.storage.local.get({ viewed: {}, hideViewed: false }, (data) => {
    $('count').textContent = Object.keys(data.viewed).length;
    $('hide').checked = data.hideViewed;
  });
}

$('hide').addEventListener('change', (e) => {
  chrome.storage.local.set({ hideViewed: e.target.checked });
});

$('export').addEventListener('click', () => {
  chrome.storage.local.get({ viewed: {} }, (data) => {
    const blob = new Blob([JSON.stringify(data.viewed, null, 2)], {
      type: 'application/json',
    });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'github-viewed.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    say('Exported.');
  });
});

$('import').addEventListener('click', () => $('file').click());

$('file').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  let incoming;
  try {
    incoming = JSON.parse(await file.text());
  } catch {
    say('That file is not valid JSON.');
    return;
  }
  const valid = {};
  if (incoming && typeof incoming === 'object' && !Array.isArray(incoming)) {
    for (const [key, entry] of Object.entries(incoming)) {
      if (/^[^/\s]+\/[^/\s]+#\d+$/.test(key) && entry && Number.isFinite(entry.at)) {
        // A mark dated in the future would never show as updated.
        valid[key.toLowerCase()] = { at: Math.min(entry.at, Date.now()) };
      }
    }
  }
  const added = Object.keys(valid).length;
  if (!added) {
    say('No viewed items found in that file.');
    return;
  }
  chrome.storage.local.get({ viewed: {} }, (data) => {
    // Merge, keeping the later mark for items present in both.
    const merged = { ...data.viewed };
    for (const [key, entry] of Object.entries(valid)) {
      if (!merged[key] || merged[key].at < entry.at) merged[key] = entry;
    }
    chrome.storage.local.set({ viewed: merged }, () => {
      refresh();
      say(
        chrome.runtime.lastError
          ? `Import failed: ${chrome.runtime.lastError.message}`
          : `Imported ${added} items.`
      );
    });
  });
});

$('clear').addEventListener('click', () => {
  if (!confirm('Remove every viewed mark? This cannot be undone.')) return;
  chrome.storage.local.set({ viewed: {} }, () => {
    refresh();
    say('Cleared.');
  });
});

refresh();
