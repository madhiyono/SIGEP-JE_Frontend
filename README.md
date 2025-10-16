<div align="center">

# SIGEP-JE — Client Website

Public-facing website and dashboard built with Next.js 14 (App Router), Apollo Client (GraphQL), Tailwind CSS, and Radix UI primitives.

</div>

## Overview

This project powers the client website for SIGEP-JE. It includes:

- Landing pages and content sections (events, announcements, FAQs, reflections, certificates)
- Authentication (login, register, verify)
- User and admin dashboards
- GraphQL integration via Apollo Client
- Component system using Tailwind CSS and Radix UI

The app is organized using Next.js App Router under the `app/` directory.

## Tech Stack

- Next.js 14 (App Router)
- React 18
- Apollo Client (`@apollo/client`) with Next.js integration
- Tailwind CSS + Radix UI + shadcn/ui-style components
- Node.js 18.17+ recommended

## Prerequisites

- Node.js 18.17 or newer
- A package manager: npm, pnpm, yarn, or bun (a `bun.lockb` is present; bun works great as well)
- A running GraphQL API endpoint

## Environment Variables

Create a `.env.local` at the project root with:

```ini
NEXT_PUBLIC_GRAPHQL_BASEURL=https://your-graphql-server.example.com/graphql
NEXT_PUBLIC_FB_URL=https://facebook.com/your-page
NEXT_PUBLIC_IG_URL=https://instagram.com/your-page
NEXT_PUBLIC_WHATSAPP_URL=https://wa.me/6200000000000?text=Shalom%2C%20Pengurus.%20Saya%20Ingin%20Bertanya
NEXT_PUBLIC_ANDROID_DOWNLOAD_URL=https://drive.google.com/drive/folders/your-folder-id

# Optional: override Next/Image remote patterns
NEXT_PUBLIC_IMAGES_PROTOCOL=https
NEXT_PUBLIC_IMAGES_HOSTNAME=server.gpdibangkam.my.id
NEXT_PUBLIC_IMAGES_PORT=
NEXT_PUBLIC_IMAGES_PATHNAME=/public/**
```

Notes:

- Auth token is read from the `token` cookie and sent as the `authorization` header.
- Remote images are allowed from `https://server.gpdibangkam.my.id/public/**` (see `next.config.mjs`).
- Copy `.env.example` to `.env.local` and edit values. `.env*` files are git-ignored (except `.env.example`).

## Getting Started (Development)

Windows PowerShell examples are shown below. Use your preferred package manager.

```powershell
# install dependencies
npm install

# start the dev server
npm run dev

# open your browser
Start-Process http://localhost:3000/
```

Alternative package managers:

```powershell
# pnpm
pnpm install; pnpm dev

# yarn
yarn; yarn dev

# bun (if installed)
bun install; bun dev
```

## Build & Run (Production)

```powershell
npm run build; npm run start
```

## Lint

```powershell
npm run lint
```

## Project Scripts

- `dev` — start development server
- `build` — build for production
- `start` — start production server
- `lint` — run ESLint

## Project Structure

```
app/
  (landing-page)/
  (detail-page)/
  auth/
  dashboard/
components/
  ui/            # Tailwind/Radix-based primitives
  ...            # Cards, lists, headers, etc.
lib/
  apollo-client.js
  ...
public/
styles/
```

Key integration:

- GraphQL client: `lib/apollo-client.js` uses `NEXT_PUBLIC_GRAPHQL_BASEURL` and cookie-based token.

## Deployment

This project is optimized for deployment on Vercel or any Node-compatible host.

Helpful resources:

- Next.js Deployment: https://nextjs.org/docs/deployment
- Vercel: https://vercel.com/

## License

This project is licensed under the MIT License — see the `LICENSE` file for details.

## Acknowledgements

- Next.js
- Apollo Client
- Tailwind CSS
- Radix UI
