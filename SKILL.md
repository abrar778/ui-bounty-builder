---
name: ui-bounty-builder
description: Membangun, memverifikasi, dan men-deploy antarmuka web modern, interaktif, dan production-ready (React + Vite + Tailwind CSS + GSAP) serta bukti HOLDING.json untuk submission bounty make.fun.
---

# UI Bounty Builder Skill

Gunakan skill ini saat membuat prototipe UI, frontend dashboard, atau aplikasi interaktif untuk submission bounty di `make.fun`.

## Standar Kualitas Desain (Wajib Dipenuhi)
1. **Realistis Tanpa Dummy Data Kosong:** Gunakan format alamat wallet asli (`0x71C...89A4`), angka desimal wajar (`1,420.85 USDC`), status jaringan aktif, dan riwayat transaksi masuk akal. Dilarang keras menggunakan *Lorem Ipsum*.
2. **Interaktif & Hidup:** Wajib memiliki *state* interaktif: perpindahan tab, kalkulasi input *real-time*, simulasi *signing* / *loading state*, tombol salin alamat, dan *toast notification*.
3. **Hirarki Tipografi & Tema:** Terapkan tema *dark mode* modern berkontras tinggi, gunakan `font-mono` untuk semua angka, saldo, persentase, dan hash, serta gunakan ikon dari `lucide-react`.
4. **Lengkap di Semua Kondisi:** Tampilkan status *empty*, *pending*, maupun *settled/confirmed* secara jelas.

## Animasi dengan GSAP (Wajib untuk UI yang Hidup)
GSAP sekarang 100% gratis termasuk semua plugin (ScrollTrigger, SplitText, MorphSVG, Flip, Draggable, MotionPath). Scaffold sudah meng-install `gsap` + `@gsap/react` otomatis.

- **React:** pakai hook `useGSAP()` dari `@gsap/react` (cleanup otomatis, pengganti `useEffect` untuk animasi). Daftarkan plugin sekali: `gsap.registerPlugin(ScrollTrigger, Flip, SplitText)`.
- **Pola yang dipakai:**
  - *Entrance stagger:* kartu/baris tabel muncul fade + naik (`y: 16 → 0`, `opacity: 0 → 1`, `stagger: 0.06`).
  - *Count-up angka:* saldo/statistik `font-mono` dihitung naik dengan `snap` agar tidak menggeser layout.
  - *ScrollTrigger:* reveal section saat scroll untuk halaman panjang/landing.
  - *Flip:* transisi layout saat ganti tab atau filter daftar.
  - *SplitText:* animasi per huruf/kata untuk headline hero.
- **Aturan:** animasikan hanya `transform` + `opacity` (hindari animasi `width`/`height`/`top`/`left`); durasi 0,3–0,8 detik, ease `power2.out`/`power3.out`; hormati `prefers-reduced-motion` lewat `gsap.matchMedia()`.
- **Kapan tidak perlu:** hover state dan transisi sederhana cukup pakai CSS transition — GSAP untuk sekuens, stagger, scroll, dan angka.

## Alur Kerja Eksekusi Agent
1. **Generate UI:** Tulis kode aplikasi React lengkap di `src/App.jsx` mengikuti standar kualitas di atas.
2. **Build & Deploy Vercel:** Jalankan `bash scripts/scaffold-and-deploy.sh` untuk membungkus kode ke proyek Vite + Tailwind v4, melakukan `npm run build`, dan men-deploy ke Vercel guna mendapatkan URL *live demo* (`entry_link`).
3. **Generate Holding Proof:** Jalankan `node scripts/generate-holding.mjs` (dengan `MAKE_FUN_API_KEY` dan `WALLET_PRIVATE_KEY`) untuk membuat `HOLDING.json` bertanda tangan EIP-712 (`eth_signTypedData_v4`).
4. **Kepatuhan Repo Submission:** Pastikan `HOLDING.json` dan `README.md` (berisi deskripsi fitur + URL *live demo*) ter-commit rapi di repositori submission utama sebelum dikirim.