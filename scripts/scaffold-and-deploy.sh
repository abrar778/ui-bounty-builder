#!/usr/bin/env bash
set -e

APP_DIR="${1:-bounty-ui-app}"
SOURCE_JSX="${2:-generated_App.jsx}"

echo ">>> [1/4] Menyiapkan proyek React + Vite di $APP_DIR..."
if [ ! -d "$APP_DIR" ]; then
  npm create vite@latest "$APP_DIR" -- --template react
fi

cd "$APP_DIR"
npm install lucide-react tailwindcss @tailwindcss/vite gsap @gsap/react

echo ">>> [2/4] Konfigurasi Tailwind CSS v4..."
cat << 'EOF' > vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
EOF

echo '@import "tailwindcss";' > src/index.css

if [ -f "../$SOURCE_JSX" ]; then
  cp "../$SOURCE_JSX" src/App.jsx
fi

echo ">>> [3/4] Menjalankan production build..."
npm run build

echo ">>> [4/4] Deploy ke Vercel..."
if [ -n "$VERCEL_TOKEN" ]; then
  npx vercel --prod --yes --token="$VERCEL_TOKEN"
else
  echo "VERCEL_TOKEN tidak diset. Build lokal selesai di $APP_DIR/dist"
fi