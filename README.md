# IPL Auction Pro — Fresh Vercel Project

This is a new React + TypeScript + Vite application. Vercel hosts the frontend and serverless API routes. Neon Postgres stores multiplayer auction rooms.

## Deploy
1. Extract this ZIP.
2. Upload the **contents** of `ipl-auction-pro-fresh` to the root of a new GitHub repository. Do not upload `node_modules`, `.env`, or `dist`.
3. Import the repository into Vercel. Use Vite, build command `npm run build`, output directory `dist`, root directory `./`.
4. Deploy. The frontend build does not need database credentials.

## Connect Neon
1. In Vercel, open the project and add a Neon Postgres integration from the Marketplace.
2. Connect it to this Vercel project and ensure `DATABASE_URL` is available in Project Settings → Environment Variables.
3. Open Neon SQL Editor and run `database/schema.sql`.
4. Redeploy the Vercel project.

## Verify
Visit `/api/health`. It should return `{"ok":true,"database":"connected"}`.

## Important scope
- Multiplayer room state is stored in Neon and clients poll every 3.5 seconds. No persistent WebSocket server is required.
- This is a working starter foundation, not a fully hardened public competition platform. Bid/sell actions currently update shared room state from the browser; production use needs server-side transactional bid validation, authenticated room roles, and optimistic concurrency control.
- The included 40-player list is sample data, not an official final 2027 registry.
- Never commit database credentials, `.env`, or `node_modules`.
