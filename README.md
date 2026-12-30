# Duplicate Name Scout

A small, free Obsidian Community Plugin prototype. Lists Markdown notes with matching normalized basenames across folders.

## Safety and limits

The scan is read-only: it lists candidate paths for manual review and does not edit, move, or delete notes. It does not compare content or merge files. The code uses local Obsidian APIs and makes no network requests; this is a source review claim, not a guarantee about other installed software.

## Use

Copy these files to .obsidian/plugins/duplicate-name-scout/ in a disposable vault, enable the plugin, then run its command from Obsidian's Command palette. Test with copied sample notes first.

## Status

Prototype only. It has not been submitted to the Obsidian Community Plugins directory and live runtime behavior has not been verified across app versions and vault configurations. The included main.js is ready for local loading.

## License

0BSD. See [LICENSE](LICENSE).

