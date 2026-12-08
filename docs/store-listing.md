# Chrome Web Store listing

Text for the developer dashboard. Package: `dist/viewed-marker-<version>.zip` (`./build.sh`).
Screenshot (1280x800): `docs/screenshot.png`. Icon (128x128): `icons/icon-128.png`.

Item ID: `ibakfebicgfaibgmfjcdmmjbcignodjj` · https://chromewebstore.google.com/detail/ibakfebicgfaibgmfjcdmmjbcignodjj

Whale Store ID: `bpapdopeeonajpbkcmaadgfkhihijcol` · https://store.whale.naver.com/detail/bpapdopeeonajpbkcmaadgfkhihijcol (category 생산성, keywords: github, pull request, issue, viewed, review)

## Store listing

- **Name:** Viewed Marker
- **Summary:** Privately mark GitHub pull requests and issues as viewed. Stored only in your browser.
- **Category:** Developer Tools
- **Language:** English

**Description**

GitHub has a "Viewed" checkbox for files in a pull request, but nothing for the pull requests and issues themselves.
Labels, reactions and comments are public and add noise for everyone else.

Viewed Marker adds a checkbox that only you can see:

- in front of every title in pull request and issue lists (viewed rows are dimmed)
- in front of the title on each pull request and issue page
- an "updated" flag when an item changed after you marked it
- popup: hide viewed items, export, import, clear

Marks are stored in this browser only. The extension makes no network requests.

Source: https://github.com/seunggabi/chrome-viewed-marker

## Privacy practices

- **Single purpose:** Let the user privately mark GitHub pull requests and issues as viewed.
- **storage justification:** Saves the list of items the user marked as viewed, and the "hide viewed" setting, in the browser.
- **Host permission justification (github.com):** The content script adds the checkboxes to GitHub pull request and issue pages.
- **Remote code:** No.
- **Data usage:** Does not collect or use any user data.
- **Privacy policy URL:** https://github.com/seunggabi/chrome-viewed-marker/blob/main/PRIVACY.md
