# Team Shoutouts

Production-ready starter for a responsive **Team Shoutouts** web app with React + TypeScript (Vite), Express + TypeScript, MSAL auth, Microsoft Graph integration, and SharePoint List create/read.

## Project structure

- `client/` – React frontend with MSAL login, compose flow, GIF picker, feed, detail page.
- `server/` – Express API layer that accepts forwarded Microsoft Graph access tokens and writes/reads SharePoint list items.

## Features implemented

- `/login` route with Microsoft Entra ID sign-in.
- Authenticated app shell with avatar menu and dark mode toggle.
- `/new` shoutout composer:
  - Searchable people picker.
  - Category selector.
  - 500-char message with counter.
  - Optional GIPHY search/select/remove.
  - Validation + loading state + success toast.
- `/` feed route:
  - Card layout for recent shoutouts.
  - Search + recipient + category filtering.
  - Pagination controls.
- `/shoutout/:id` detail view:
  - Full metadata and GIF.
  - Copy link action.
- Defensive API validation and error handling.
- XSS protection on rendered message text via DOMPurify.

## SharePoint list schema support

The server writes/read fields matching these internal names:

- `Title`
- `RecipientName`
- `RecipientEmail`
- `RecipientAadId`
- `RecipientManagerEmail` (best-effort manager lookup via Graph; blank if unavailable)
- `SenderName`
- `SenderEmail`
- `SenderAadId`
- `Category`
- `Message`
- `GifUrl`
- `GifPreviewUrl`
- `CreatedAt`
- `Status` (`New`)

## Microsoft Entra ID app registration (high-level)

1. Create app registrations for frontend (SPA) and backend (or use one app in local dev).
2. Set redirect URI for SPA: `http://localhost:5173`.
3. Enable access token issuance for SPA.
4. Grant Microsoft Graph delegated permissions:
   - `User.Read`
   - `People.Read`
   - `Sites.ReadWrite.All`
   - Optional for manager lookup: `User.Read.All`
5. Admin-consent the required permissions.

## Server app permissions / notes

Server forwards user bearer token to Graph calls. Ensure the frontend requested scopes cover API use.

## Environment variables

### `client/.env`

Copy from `client/.env.example`:

```bash
VITE_API_BASE_URL=http://localhost:4000
VITE_AZURE_TENANT_ID=...
VITE_AZURE_CLIENT_ID=...
VITE_AZURE_REDIRECT_URI=http://localhost:5173
VITE_GIPHY_API_KEY=...
```

### `server/.env`

Copy from `server/.env.example`:

```bash
PORT=4000
CLIENT_URL=http://localhost:5173
AZURE_TENANT_ID=...
AZURE_CLIENT_ID=...
AZURE_CLIENT_SECRET=...
SHAREPOINT_SITE_ID=...
SHAREPOINT_LIST_ID=...
GRAPH_SCOPE=https://graph.microsoft.com/.default
```

## Local run (two terminals)

### Terminal 1 – server

```bash
cd server
npm install
npm run dev
```

### Terminal 2 – client

```bash
cd client
npm install
npm run dev
```

Then open `http://localhost:5173`.

## API endpoints

- `GET /health`
- `GET /api/shoutouts/me`
- `GET /api/shoutouts/people?query=...`
- `GET /api/shoutouts?top=20&skip=0`
- `GET /api/shoutouts/:id`
- `POST /api/shoutouts`

## Notes for Power Automate compatibility

Each list item contains sender, recipient, category, message, status, and optional manager email fields needed for manager notification flows.

