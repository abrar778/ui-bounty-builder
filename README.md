# UI Bounty Builder Skill

Agent skill untuk menghasilkan dan men-deploy antarmuka web modern, interaktif, dan *production-ready* menggunakan React, Vite, dan Tailwind CSS beserta verifikasi `HOLDING.json` untuk `make.fun`.

## Raw Skill URL
`https://raw.githubusercontent.com/abrar778/ui-bounty-builder/main/SKILL.md`

## Isi
- `SKILL.md` — standar kualitas desain + alur kerja agent (generate UI → build & deploy Vercel → generate `HOLDING.json` → commit ke repo submission).
- `scripts/scaffold-and-deploy.sh` — bungkus `src/App.jsx` ke proyek Vite + Tailwind v4, `npm run build`, deploy ke Vercel (butuh `VERCEL_TOKEN`).
- `scripts/generate-holding.mjs` — buat `HOLDING.json` bertanda tangan EIP-712 (butuh `MAKE_FUN_API_KEY` dan `WALLET_PRIVATE_KEY` di environment).
