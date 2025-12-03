# YouTube Playlist Time Calculator

A simple Chrome Extension to calculate the total duration of a YouTube playlist.

## Features

*   Calculates the total time of all videos currently loaded on a YouTube playlist page.
*   Handles playlists with videos of varying lengths (seconds, minutes, hours).
*   Displays the result in a clean `HH:MM:SS` or `MM:SS` format.

## How to Install and Use

Since this extension is not on the Chrome Web Store, you need to load it manually as an "unpacked extension".

### Installation

1.  **Download the Code**: Make sure all the project files (`manifest.json`, `popup.html`, `popup.js`, etc.) are in a single folder on your computer.
2.  **Open Chrome Extensions**: Open Google Chrome and navigate to `chrome://extensions`.
3.  **Enable Developer Mode**: In the top-right corner, turn on the **Developer mode** toggle.
4.  **Load Unpacked**: Click the **Load unpacked** button that appears on the top-left.
5.  **Select Folder**: In the file dialog, select the folder where you saved the project files (e.g., `PlaylistTimeCalculator`).

The extension icon should now appear in your browser's toolbar.

### Usage

1.  Navigate to any YouTube playlist page (e.g., `https://www.youtube.com/playlist?list=...`).
2.  **Important**: Scroll down the playlist to ensure all the videos you want to include in the calculation are loaded on the page. The extension can only calculate the time for videos that are visible in the DOM.
3.  Click on the extension's icon in your browser toolbar to open the popup.
4.  Click the **Calculate Total Time** button.
5.  The total duration will be displayed in the popup.

## Code Overview

This project is built with standard web technologies and follows the Chrome Extension Manifest V3 structure.

### `manifest.json`

This is the core configuration file for the extension.
*   `"manifest_version": 3`: Specifies that we are using the latest manifest version.
*   `"permissions": ["activeTab", "scripting"]`: Requests the necessary permissions. `activeTab` allows the extension to run on the currently open tab when the user interacts with it, and `scripting` is required to inject our calculation script.
*   `"action"`: Defines the popup that opens when the user clicks the extension's icon in the toolbar.

### `popup.html`

This file defines the simple HTML structure for the popup window. It contains a title, a button (`#calculateBtn`), and a `div` (`#result`) to display the calculated time. It also includes the `popup.js` script.

### `popup.js`

This script contains the logic for the popup UI.
*   It adds a click event listener to the "Calculate" button.
*   When clicked, it uses `chrome.tabs.query` to get the current active tab.
*   It then uses `chrome.scripting.executeScript` to inject the `calculatePlaylistDuration` function into the active YouTube tab.
*   It receives the result from the injected script and displays it in the `#result` div. Error handling is included for cases where the script injection fails or no playlist data is found.

#### `calculatePlaylistDuration()` function

This function is the heart of the extension, but it runs on the YouTube page itself, not in the popup's context.
*   It queries the page for all video time elements within a playlist using a robust DOM selector (`ytd-playlist-video-renderer span.ytd-thumbnail-overlay-time-status-renderer`).
*   It iterates through each time element, parses the time string (e.g., "12:34" or "1:05:22"), and adds the duration in seconds to a running total.
*   Finally, it converts the total seconds back into a human-readable `HH:MM:SS` or `MM:SS` format and returns the string result.