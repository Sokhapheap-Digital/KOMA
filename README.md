<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/7d0dcec3-e4fe-496a-a127-feed9206d6ec

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Telegram sign-in

Telegram sign-in is served by the Vercel function at `/api/telegram-auth`. In BotFather, configure the Login Widget for the domain where this app is hosted and ensure its bot username is `koma_login_bot`. Add the bot token as the server-side `TELEGRAM_BOT_TOKEN` environment secret in your deployment settings; do not use a `VITE_` variable or expose the token to the browser.

For local testing, use `vercel dev` with `TELEGRAM_BOT_TOKEN` set in `.env.local`; Vite's standalone `npm run dev` does not run the API function.
