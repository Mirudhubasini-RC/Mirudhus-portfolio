# Mirudhubasini RC — Portfolio Lab

Interactive portfolio: **Pick a world** playground with React Three Fiber toys,
storytelling sections, and a Node contact API.

## Stack

- **Client:** React, TypeScript, Vite, R3F, Framer Motion
- **Server:** Express (contact endpoint)

## Develop

```bash
# terminal 1 — API
npm run dev --prefix server

# terminal 2 — site (http://localhost:5180)
npm run dev --prefix client
```

Open http://localhost:5180 — API proxied to http://localhost:3001.

## Build

```bash
npm run build --prefix client
```
