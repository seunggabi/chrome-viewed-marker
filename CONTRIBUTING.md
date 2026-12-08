# Contributing

Thanks for helping! Issues and pull requests are welcome.

## Build and run

No bundler and no dependencies: the repository folder is the extension.

```bash
./build.sh           # check the manifest and scripts, write dist/viewed-marker-<version>.zip
```

To try a change: open `chrome://extensions` (`whale://extensions` in Whale), turn on **Developer mode**,
**Load unpacked** this folder, and press the reload icon on the extension card after each edit. Reload the GitHub tab too.

## Layout

| Path | What |
|---|---|
| `manifest.json` | extension manifest (MV3) and version |
| `content.js` | finds list rows and page titles on `github.com`, adds the checkboxes, reads and writes the marks |
| `content.css` | checkbox and dimmed-row styles |
| `popup.html`, `popup.js` | toolbar popup: hide viewed, export, import, clear |
| `icons/` | extension icons |

## Pull requests

- GitHub's pages change often: anchor on link paths and `data-testid`, not on generated class names.
- Say which pages you tried (repository list, pull request, issue) and in which browser.
- A release happens when `version` in `manifest.json` changes on `main`.
- PRs are merged with merge commits.

By contributing you agree that your work is licensed under the [MIT License](LICENSE) and you follow the
[Code of Conduct](CODE_OF_CONDUCT.md).
