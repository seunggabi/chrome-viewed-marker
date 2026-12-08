# Viewed Marker

Privately mark GitHub pull requests and issues as viewed.

GitHub has a "Viewed" checkbox for files in a pull request, but nothing for the
pull requests and issues themselves. Labels, reactions and comments are public
and add noise for everyone else. This extension adds a checkbox that only you
can see.

## Features

- A checkbox in front of every title in pull request and issue lists. Viewed
  rows are dimmed.
- A "Mark viewed" button on each pull request and issue page.
- An "updated" flag (orange `!`) when an item changed after you marked it.
- Popup: hide viewed items, export, import, clear.

## Privacy

Marks are stored in this browser only (`chrome.storage.local`). The extension
makes no network requests and sends nothing to GitHub or anywhere else. The
only permission it asks for is `storage`.

## Install

1. Download or clone this repository.
2. Open `chrome://extensions` (`whale://extensions` in Whale).
3. Turn on **Developer mode**.
4. Click **Load unpacked** and pick the repository folder.

## Limits

- Marks stay on one machine. Use export and import to move them.
- The "updated" flag needs a full page load. Rows loaded by paging or
  filtering without a reload show as viewed until the page is reloaded.
- Search result pages (`/search`) are not supported.

## Related

Feature request for a built-in version:
https://github.com/orgs/community/discussions/215099

## License

MIT
