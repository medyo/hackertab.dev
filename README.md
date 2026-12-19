# Hackertab

### Your developer world, one new tab.

Bring developer news, trending repositories, engineering blogs, and newsletters into one customizable dashboard. Follow your stack, choose your sources, and make your new tab a useful starting point.

**[Install for Chrome](https://bit.ly/hackertab-ch)** · **[Install for Firefox](https://bit.ly/hackertab-ff)** · **[Open the web app](https://now.hackertab.dev)**

![Hackertab dashboard with developer news and trending repositories](demo/demo_hackertab.dev.jpeg)

## Keep up with what you care about

Your interests span more than one website. Hackertab brings your developer reading together, without asking you to change where you find it.

- 💻 **Follow your stack.** Personalize your dashboard around programming languages, frameworks, and topics.
- 🗂️ **Choose your sources.** Follow developer communities, engineering blogs, and upcoming events.
- 📨 **Keep up with newsletters.** Read Android Weekly, This Week in React, and weekly.tf alongside your other sources.
- ✨ **Discover relevant articles.** Explore an AI-powered feed based on your selected interests.
- 📡 **Bring your own feeds.** Add custom RSS feeds beyond the built-in catalog.
- ⚙️ **Make room for your workflow.** Reorder sources, switch layouts, and control how many cards appear.
- 🔖 **Save it for later.** Bookmark articles to revisit.
- 🌙 **Read comfortably.** Choose a light or dark theme, and pause the feed with Do Not Disturb when it’s time to focus.

## Your sources, together

### Developer communities

GitHub · Hacker News · DEV Community · Hashnode · Reddit · Lobsters · Product Hunt · freeCodeCamp · Medium · Indie Hackers · HackerNoon

[Suggest a developer community](https://github.com/medyo/hackertab.dev/issues/new?title=Source%20suggestion%3A%20Developer%20community)

### Engineering blogs

Cloudflare · Docker · Netflix · Meta Engineering · OpenAI · Sentry · Datadog · Apple Developer · LogRocket

[Suggest an engineering blog](https://github.com/medyo/hackertab.dev/issues/new?title=Source%20suggestion%3A%20Engineering%20blog)

### Newsletters

Android Weekly · This Week in React · weekly.tf

[Suggest a newsletter](https://github.com/medyo/hackertab.dev/issues/new?title=Source%20suggestion%3A%20Newsletter)

### Events and custom feeds

Discover upcoming developer events through Confs.tech, or add your own RSS feeds.

[Suggest an event source or RSS feed](https://github.com/medyo/hackertab.dev/issues/new?title=Source%20suggestion%3A%20Events%20or%20RSS)

## Get started

1. Install Hackertab for [Chrome](https://bit.ly/hackertab-ch) or [Firefox](https://bit.ly/hackertab-ff).
2. Open a new tab.
3. Choose your interests and sources.

No extension needed to try it: [open Hackertab in your browser](https://now.hackertab.dev).

## Development

This repository contains the Hackertab web frontend and browser extension builds. The local setup below connects to the hosted Hackertab API; it does not run the backend locally.

### Requirements

- Node.js 18, matching the current project configuration
- Yarn 1.22.22
- Bash, `jq`, and `zip` for browser extension builds

### Run locally

Clone the repository and switch to the development branch:

```bash
git clone https://github.com/medyo/hackertab.dev.git
cd hackertab.dev
git switch develop
yarn
```

Create an `.env` file in the project root:

```dotenv
VITE_API_URL=https://api.hackertab.dev/
VITE_BUILD_TARGET=web
```

Start the development server:

```bash
yarn start
```

Open the URL printed in your terminal, typically `http://localhost:5173`.

### Optional integrations

These environment variables configure authentication, analytics, and error reporting:

```dotenv
VITE_FIREBASE_API_KEY=
VITE_AMPLITUDE_URL=
VITE_AMPLITUDE_KEY=
VITE_SENTRY_DSN=
```

Authentication features are unavailable without the authentication configuration.

### Build

**Web app**

```bash
yarn build:web
```

Output: `dist/web/`

**Chrome extension**

```bash
yarn build:chrome
```

Output: `dist/chrome/` and `chrome_extension.zip`

**Firefox extension**

```bash
yarn build:firefox
```

Output: `dist/firefox/`, `firefox_extension.zip`, and `source_code.zip`

The browser-specific commands set the build target and platform automatically. For a generic extension build, set `VITE_BUILD_TARGET=extension` and `VITE_BUILD_PLATFORM` to `chrome` or `firefox`.

## Contributing

Help make Hackertab a better starting point for developers.

Bug fixes, interface improvements, documentation updates, and source suggestions are welcome.

- Start from the `develop` branch.
- Keep changes focused and explain what they solve.
- Run the relevant build and describe how you verified your changes.
- Include before-and-after screenshots for interface changes.
- Open an issue before starting a larger change.

[Report a bug or suggest an improvement](https://github.com/medyo/hackertab.dev/issues). For bug reports, include your browser, reproduction steps, and expected behavior.

## Support

Questions or feedback? [Open an issue](https://github.com/medyo/hackertab.dev/issues) or email [hello@hackertab.dev](mailto:hello@hackertab.dev).

[Privacy policy](https://www.hackertab.dev/privacy-policy) · [Terms and conditions](https://www.hackertab.dev/terms-and-conditions)

## Maintainer

Created and maintained by [@medyo](https://github.com/medyo).

## License

Licensed under [Apache 2.0](LICENSE).
