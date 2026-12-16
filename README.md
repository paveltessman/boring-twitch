# Boring Twitch

Boring Twitch is a Chrome extension that lets you hide distractions on the Twitch
desktop site. Inspired by [Unhook for YouTube](https://unhook.app/), it gives you
control over what you see when you open Twitch, pick a stream, or join chat.

## Why use it?

- **Go straight to the channels you follow.** Hide suggested channels in the sidebar and
  open [Following](https://www.twitch.tv/directory/following/live) to see who's live.
- **Browse when you feel like it.** Hide the featured carousel while keeping the home
  feed visible, or hide both and use Search and Browse to find streams.
- **Keep chat focused on the conversation.** Hide watch streak prompts while keeping
  regular messages visible. You can also hide channel points and the viewer count if you
  find yourself checking them during a stream.

## What gets hidden?

Each filter works independently. **Turning a filter on hides that part of Twitch.**

| Filter                | What it hides                                   | Default |
| --------------------- | ----------------------------------------------- | ------- |
| Suggested channels    | Channel recommendations in the sidebar          | Hidden  |
| Featured carousel     | Featured streams at the top of the homepage     | Hidden  |
| Home feed             | Recommendation rows below the carousel          | Hidden  |
| Notification inbox    | The inbox button in the navigation bar          | Hidden  |
| Whispers button       | The shortcut to private messages                | Visible |
| Prime and Bits offers | Prime and Bits promotions in the navigation bar | Hidden  |
| Watch streak prompts  | Streak reminders and milestone prompts in chat  | Hidden  |
| Channel points        | The points balance and related animations       | Visible |
| Viewer count          | The number of people watching a stream          | Visible |

## Installation

1. Open `chrome://extensions` and turn on Developer mode.
2. Click **Load unpacked** and select the `extension` folder containing manifest.json.
   If using the ZIP, extract it first.
3. Refresh existing Twitch tabs. Open **Boring Twitch** from Chrome’s Extensions menu.

## Customize your experience

Open **Boring Twitch** from Chrome’s Extensions menu and toggle any filter. Changes
apply immediately to open Twitch tabs. Use the top switch to pause all filters without
losing your choices, or select **Reset defaults** to restore the settings in the table.

**Homepage looks empty?** Both homepage filters are on by default. Turn off **Home
feed** to bring back recommendations while leaving the carousel hidden.

## Privacy and limitations

Settings stay in Chrome local storage. The extension adds CSS to Twitch pages and makes
no network requests. Hiding UI does not stop playback, suppress browser push
notifications, change account settings or disable streak tracking. Twitch layout
experiments and translations can affect matching, especially in the sidebar and
signed-in chat.

## Development

The extension uses Chrome Manifest V3 and has no build step or runtime dependencies.

### Smoke test

With Node.js, run `npm install --no-save playwright-core`, then
`npx playwright-core install chromium` and `node test.cjs`. Set CHROME to use an
existing Chromium executable. The test loads the real extension against locally supplied
markup and checks late chat updates, filtering, persistence, pause and reset.
