# Chess Retextured

A browser extension that lets you replace chess pieces and boards on [Chess.com](https://www.chess.com/) and [Lichess](https://lichess.org/) with your own custom images.

**Firefox add-on:** https://addons.mozilla.org/en-US/firefox/addon/chess-retextured/

## Features

- Upload custom images for all 12 chess pieces
- Use a custom board image or choose separate light and dark square colors
- Create, duplicate, rename, and delete multiple skins
- Export skins as JSON files and import them later
- Changes save automatically in browser storage
- Works on Chess.com and Lichess

## Installation

### Firefox

Install Chess Retextured from the [Firefox Add-ons store](https://addons.mozilla.org/en-US/firefox/addon/chess-retextured/).

### Load locally

1. Clone or download this repository.
2. Open `about:debugging#/runtime/this-firefox` in Firefox.
3. Click **This Firefox**, then **Load Temporary Add-on**.
4. Select `manifest.json` from the repository.

## Usage

1. Click the Chess Retextured extension icon.
2. Select or create a skin.
3. Upload images for individual pieces.
4. Choose a board image or set light and dark square colors.
5. Visit Chess.com or Lichess to see the changes automatically.

## Skin files

Skins can be exported and imported from the options page. An exported skin is a JSON file containing:

- The skin name
- Custom piece images
- A custom board image, if used
- Board light and dark colors
- The selected board mode

## Privacy

Chess Retextured stores skins locally in browser storage. It does not require a server or account, and it does not collect or transmit skin data.

## Development

Chess Retextured is a Manifest V3 browser extension:

- `manifest.json` - extension configuration
- `content.js` - applies the active skin to Chess.com and Lichess
- `options.html` and `options.js` - skin editor and storage management
- `background.js` - opens the options page when the toolbar icon is clicked

## License

This project is licensed under the [MIT License](LICENSE).
