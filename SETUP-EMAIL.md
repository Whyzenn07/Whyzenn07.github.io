# 📧 Panduan Setup Email — Gmail App Password

> Ikuti langkah-langkah berikut agar form Contact di portfolio bisa mengirim email langsung ke `wahyuargomu123@gmail.com`.

---

## Prasyarat

- Akun Google: `wahyuargomu123@gmail.com`
- **2-Step Verification harus AKTIF** di akun tersebut

---

## Langkah 1 — Aktifkan 2-Step Verification (jika belum)

1. Buka: https://myaccount.google.com/security
2. Di bagian **"How you sign in to Google"**, klik **"2-Step Verification"**
3. Ikuti petunjuk untuk mengaktifkannya
4. Setelah aktif, lanjut ke Langkah 2

---

## Langkah 2 — Buat Gmail App Password

1. Buka: **https://myaccount.google.com/apppasswords**
2. Login dengan akun `wahyuargomu123@gmail.com`
3. Di kolom **"App name"**, ketik: `Portfolio Contact Form`
4. Klik **"Create"**
5. Google akan menampilkan **kode 16 digit** seperti: `abcd efgh ijkl mnop`
6. **Salin kode tersebut** (tanpa spasi tidak masalah, dengan spasi juga boleh)

---

## Langkah 3 — Isi di `.env` Lokal

Edit file `backend/.env`:

```env
GMAIL_USER=wahyuargomu123@gmail.com
GMAIL_APP_PASSWORD=abcdefghijklmnop
```

> ⚠️ Ganti `abcdefghijklmnop` dengan kode 16 digit yang sudah disalin.

---

## Langkah 4 — Isi di Vercel Dashboard (untuk Production)

Jika website di-deploy ke **Vercel**:

1. Buka: https://vercel.com/dashboard
2. Pilih project portfolio kamu
3. Klik **Settings** → **Environment Variables**
4. Tambahkan dua variable berikut:

| Name | Value |
|------|-------|
| `GMAIL_USER` | `wahyuargomu123@gmail.com` |
| `GMAIL_APP_PASSWORD` | *(kode 16 digit dari langkah 2)* |

5. Klik **Save** dan **Redeploy** project

---

## Verifikasi

Setelah setup selesai:

1. Jalankan backend lokal: `npm run server` (dari folder root)
2. Buka portfolio dan isi form Contact
3. Klik **Kirim Pesan**
4. Cek inbox `wahyuargomu123@gmail.com` — email harusnya masuk dalam beberapa detik

---

## Troubleshooting

| Error | Solusi |
|-------|--------|
| `EAUTH` — App Password tidak valid | Pastikan kode 16 digit sudah benar, buat ulang jika perlu |
| Email tidak masuk | Cek folder **Spam/Junk** di Gmail |
| `GMAIL_APP_PASSWORD belum dikonfigurasi` | Pastikan `.env` sudah diisi dan server di-restart |
| Error 535 | 2-Step Verification belum aktif, aktifkan dulu |

---

## Catatan Keamanan

- ❌ **Jangan pernah commit** file `.env` ke Git
- File `backend/.gitignore` sudah mengecualikan `.env` secara otomatis
- App Password bisa dicabut kapan saja di https://myaccount.google.com/apppasswords
