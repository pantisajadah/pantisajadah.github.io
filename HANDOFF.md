# Onboarding — Website Panti Sajadah

> Panduan teknis untuk tim IT Yayasan Panti Sajadah dalam mengelola dan memaintain website.

---

## 📋 Overview

Website resmi Yayasan Panti Sajadah dibangun dengan **Astro.js** dan di-deploy ke **GitHub Pages**.

| Komponen | Tech Stack |
|---|---|
| **Framework** | Astro.js v7 |
| **Styling** | TailwindCSS v4 |
| **Content** | Markdown (Content Collections) |
| **Package Manager** | Bun |
| **CI/CD** | GitHub Actions |
| **Domain** | pantisajadah.github.io → sajadah.or.id (future) |

---

## 🔧 Setup Development Environment

### Prerequisites

```bash
# 1. Install Bun
curl -fsSL https://bun.sh/install | bash

# 2. Install Git
sudo apt install git  # Linux
# atau download dari https://git-scm.com

# 3. Setup SSH Key untuk GitHub
ssh-keygen -t ed25519 -f ~/.ssh/id_ed25519_pantisajadah -C "yayasan.sajadah01@gmail.com"
# Tambahkan public key ke GitHub account pantisajadah
```

### Clone & Run

```bash
# Clone repo
git clone git@github.com-pantisajadah:pantisajadah/pantisajadah.github.io.git
cd pantisajadah.github.io

# Install dependencies
bun install

# Run development server
bun run dev

# Buka browser di http://localhost:4321
```

---

## 📁 Project Structure

```
pantisajadah.github.io/
├── src/
│   ├── components/          ← UI components
│   │   ├── ui/              ← Button, Card, Badge, Icon, SectionHeader
│   │   ├── BaseHead.astro   ← SEO meta, JSON-LD
│   │   ├── Header.astro     ← Navigation
│   │   ├── Footer.astro     ← Footer
│   │   └── FloatingCTA.astro
│   ├── content/
│   │   └── berita/          ← Blog posts (markdown)
│   ├── layouts/
│   │   └── BaseLayout.astro ← Base HTML layout
│   ├── pages/               ← Routes
│   │   ├── index.astro      ← Homepage
│   │   ├── tentang.astro    ← About
│   │   ├── donasi.astro     ← Donation
│   │   ├── kontak.astro     ← Contact
│   │   ├── berita.astro     ← News listing
│   │   ├── berita/[...slug].astro ← News detail
│   │   ├── program/         ← Program sub-pages
│   │   └── transparansi.astro
│   ├── styles/
│   │   └── global.css       ← TailwindCSS config
│   └── consts.ts            ← Site constants
├── public/                  ← Static assets
├── .github/workflows/
│   └── deploy.yml           ← CI/CD config
└── astro.config.mjs         ← Astro config
```

---

## 🚀 Deployment

### Automatic (Recommended)

Website otomatis deploy setiap push ke branch `main`:

```bash
# Edit files, lalu:
git add .
git commit -m "description"
git push origin main
```

GitHub Actions akan otomatis build dan deploy ke GitHub Pages.

### Manual

```bash
# Build
bun run build

# Output ada di dist/
# Upload dist/ ke GitHub Pages
```

---

## ✍️ Content Management

### Menambah Berita/Artikel

1. Buat file markdown baru di `src/content/berita/`:

```markdown
---
title: 'Judul Artikel'
description: 'Deskripsi singkat artikel'
pubDate: '2026-07-13'
author: 'Nama Penulis'
category: 'Kategori'
heroImage: '../../assets/blog-placeholder-1.jpg'
---

Isi artikel di sini...
```

2. Push ke `main` — artikel otomatis muncul di halaman Berita dan Berita Terkini di homepage.

### Mengedit Halaman

Edit file `.astro` yang sesuai di `src/pages/`. Setiap file adalah satu halaman.

### Mengedit Komponen

File komponen ada di `src/components/`. Perubahan akan terlihat di semua halaman yang menggunakan komponen tersebut.

---

## 🔑 Akun & Credential

| Item | Keterangan |
|---|---|
| **GitHub Account** | `pantisajadah` (personal account) |
| **Email** | `yayasan.sajadah01@gmail.com` |
| **SSH Key** | `~/.ssh/id_ed25519_pantisajadah` |
| **SSH Host** | `github.com-pantisajadah` |
| **Deploy** | GitHub Actions (otomatis) |

---

## 🐛 Troubleshooting

### Build Error: Image Not Found

Jika error karena gambar tidak ditemukan:
- Pastikan gambar ada di `src/assets/` (untuk content collection)
- Atau di `public/` (untuk img langsung)

### Deploy Tidak Jalan

1. Cek GitHub Actions di tab "Actions" repo
2. Pastikan workflow "Build and Deploy" sukses
3. Cek GitHub Pages settings di repo Settings → Pages

---

**Last Updated:** Juli 2026  
**Maintained by:** Tim IT Yayasan Panti Sajadah
