# Viewed Marker

[![GitHub Stars](https://img.shields.io/github/stars/seunggabi/chrome-viewed-marker?style=social)](https://github.com/seunggabi/chrome-viewed-marker/stargazers)
[![Release](https://github.com/seunggabi/chrome-viewed-marker/actions/workflows/release.yml/badge.svg)](https://github.com/seunggabi/chrome-viewed-marker/actions/workflows/release.yml)
[![Latest Release](https://img.shields.io/github/v/release/seunggabi/chrome-viewed-marker?color=blue)](https://github.com/seunggabi/chrome-viewed-marker/releases/latest)
[![Chrome MV3](https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?logo=googlechrome&logoColor=white)](https://developer.chrome.com/docs/extensions/mv3/intro/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**[Chrome Web Store](https://chromewebstore.google.com/detail/viewed-marker/ibakfebicgfaibgmfjcdmmjbcignodjj)** · **[Whale Store](https://store.whale.naver.com/detail/bpapdopeeonajpbkcmaadgfkhihijcol)** · [Download latest](https://github.com/seunggabi/chrome-viewed-marker/releases/latest)

Privately mark GitHub pull requests and issues as viewed.

![Pull request list with viewed checkboxes](docs/screenshot.png)

GitHub has a "Viewed" checkbox for files in a pull request, but nothing for the
pull requests and issues themselves. Labels, reactions and comments are public
and add noise for everyone else. This extension adds a checkbox that only you
can see.

## Features

- A checkbox in front of every title in pull request and issue lists. Viewed
  rows are dimmed.
- The same checkbox in front of the title on each pull request and issue page.
- An "updated" flag (orange `!`) when an item changed after you marked it.
- Popup: hide viewed items, export, import, clear.

## Privacy

Marks are stored in this browser only (`chrome.storage.local`). The extension
makes no network requests and sends nothing to GitHub or anywhere else. The
only permission it asks for is `storage`.

## Install

- Chrome, Edge, Brave and other Chromium browsers: [Chrome Web Store](https://chromewebstore.google.com/detail/viewed-marker/ibakfebicgfaibgmfjcdmmjbcignodjj)
- Whale: [Whale Store](https://store.whale.naver.com/detail/bpapdopeeonajpbkcmaadgfkhihijcol)

To load it by hand instead:

1. Download the zip from the [latest release](https://github.com/seunggabi/chrome-viewed-marker/releases/latest) and unzip it, or clone this repository.
2. Open `chrome://extensions` (`whale://extensions` in Whale).
3. Turn on **Developer mode**.
4. Click **Load unpacked** and pick the folder.

## Limits

- Marks stay on one machine. Use export and import to move them.
- The "updated" flag needs a full page load. Rows loaded by paging or
  filtering without a reload show as viewed until the page is reloaded.
- Search result pages (`/search`) are not supported.

## Build

No bundler and no dependencies: the repository folder is the extension.

```bash
./build.sh            # check the manifest and scripts, write dist/viewed-marker-<version>.zip
./build.sh release    # also tag v<version> and create a GitHub release
```

CI (`.github/workflows/release.yml`) runs the build on every push to `main` and creates a release when the version in `manifest.json` is new.

## Built-in support in GitHub

A private "Viewed" marker in GitHub itself is requested in [community discussion #215099](https://github.com/orgs/community/discussions/215099). Upvote it if you want this without an extension.

## Contributing

Issues and pull requests are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).
Security reports: [SECURITY.md](SECURITY.md).

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=seunggabi/chrome-viewed-marker&type=Date)](https://star-history.com/#seunggabi/chrome-viewed-marker&Date)

## License

MIT
