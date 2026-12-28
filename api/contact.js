// ══════════════════════════════════════════════════
// Vercel Serverless Function — /api/contact
// Kirim pesan form kontak langsung ke inbox Gmail pemilik
// via SMTP (nodemailer) dengan CORS allowlist & honeypot.
// ══════════════════════════════════════════════════

import nodemailer from 'nodemailer'

const ALLOWED_EXACT_ORIGINS = new Set([
  'https://portfolio-argoo-dark-blue.vercel.app',
  'https://whyzenn07.github.io',
  'http://localhost:5173',
  'http://localhost:4173',
])

function isAllowedOrigin(origin) {
  if (!origin) return false
  if (ALLOWED_EXACT_ORIGINS.has(origin)) return true
  // Preview deployments for portfolio-argoo-dark-blue under whyzenn07s-projects
  return /^https:\/\/portfolio-argoo-dark-blue(?:-[a-z0-9-]+)?-whyzenn07s-projects\.vercel\.app$/.test(origin)
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export default async function handler(req, res) {
  const origin = req.headers.origin
  if (isAllowedOrigin(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin)
    res.setHeader('Vary', 'Origin')
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const body =
    typeof req.body === 'string'
      ? (() => { try { return JSON.parse(req.body) } catch { return {} } })()
      : (req.body ?? {})

  const { name, email, subject, message, website } = body

  // Silent honeypot check for bots
  if (typeof website === 'string' && website.trim().length > 0) {
    return res.status(200).json({ success: true })
  }

  const cleanName = typeof name === 'string' ? name.trim() : ''
  const cleanEmail = typeof email === 'string' ? email.trim() : ''
  const cleanSubject = typeof subject === 'string' ? subject.trim() : ''
  const cleanMessage = typeof message === 'string' ? message.trim() : ''

  if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
    return res.status(400).json({ error: 'Semua field wajib diisi.' })
  }
  if (cleanName.length > 100) {
    return res.status(400).json({ error: 'Nama terlalu panjang (maks 100 karakter).' })
  }
  if (cleanEmail.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ error: 'Format email tidak valid.' })
  }
  if (cleanSubject.length > 200) {
    return res.status(400).json({ error: 'Subjek terlalu panjang (maks 200 karakter).' })
  }
  if (cleanMessage.length > 5000) {
    return res.status(400).json({ error: 'Pesan terlalu panjang (maks 5000 karakter).' })
  }

  const smtpUser = process.env.SMTP_USER || process.env.GMAIL_USER
  const smtpPass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD
  const ownerEmail = process.env.CONTACT_TO_EMAIL || 'wahyuargomu123@gmail.com'

  if (!smtpUser || !smtpPass) {
    console.error('SMTP credentials belum dikonfigurasi di environment variables')
    return res.status(500).json({
      error: `Layanan email belum dikonfigurasi. Hubungi langsung ke ${ownerEmail}.`,
    })
  }

  const timestamp = new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })
  const mailSubject = `[Portfolio] ${cleanSubject} — dari ${cleanName}`

  const textBody = [
    `Pesan Baru dari Website Portfolio`,
    `Waktu  : ${timestamp} WIB`,
    `Nama   : ${cleanName}`,
    `Email  : ${cleanEmail}`,
    `Subjek : ${cleanSubject}`,
    ``,
    `Pesan:`,
    cleanMessage,
  ].join('\n')

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    })

    await transporter.sendMail({
      from: `"Portfolio Contact" <${smtpUser}>`,
      to: ownerEmail,
      replyTo: `"${cleanName.replace(/["\r\n]/g, '')}" <${cleanEmail}>`,
      subject: mailSubject,
      text: textBody,
      html: buildEmailHTML({
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject,
        message: cleanMessage,
        timestamp,
      }),
    })

    return res.status(200).json({ success: true })
  } catch (err) {
    console.error('SMTP send error:', err?.code || err?.message)
    if (err?.code === 'EAUTH') {
      return res.status(500).json({
        error: 'Autentikasi Gmail SMTP gagal. Periksa kembali App Password.',
      })
    }
    return res.status(500).json({
      error: `Gagal mengirim pesan. Silakan email langsung ke ${ownerEmail}.`,
    })
  }
}

function buildEmailHTML({ name, email, subject, message, timestamp }) {
  const s = escapeHtml
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent('Re: ' + subject)}`

  return `<!DOCTYPE html>
<html lang="id">
<head><meta charset="utf-8"/></head>
<body style="margin:0;padding:20px;background:#080d18;font-family:system-ui,-apple-system,sans-serif">
<div style="max-width:600px;margin:0 auto">
  <div style="background:linear-gradient(135deg,#00c8ff,#3b82f6);padding:24px 28px;border-radius:16px 16px 0 0">
    <h2 style="color:#080d18;margin:0;font-size:1.2rem;font-weight:800">Pesan Baru dari Portfolio</h2>
    <p style="color:rgba(8,13,24,0.7);margin:5px 0 0;font-size:0.82rem">${s(timestamp)} WIB</p>
  </div>
  <div style="background:#111827;padding:24px 28px;border:1px solid rgba(0,200,255,0.18);border-top:none;border-radius:0 0 16px 16px">
    <table style="width:100%;border-collapse:collapse;margin-bottom:18px">
      <tr>
        <td style="padding:8px 0;color:#64748b;font-size:0.76rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;width:80px;vertical-align:top">Nama</td>
        <td style="padding:8px 0;color:#e2e8f0;font-weight:600">${s(name)}</td>
      </tr>
      <tr style="border-top:1px solid rgba(0,200,255,0.08)">
        <td style="padding:8px 0;color:#64748b;font-size:0.76rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;vertical-align:top">Email</td>
        <td style="padding:8px 0"><a href="mailto:${s(email)}" style="color:#00c8ff;text-decoration:none;font-weight:600">${s(email)}</a></td>
      </tr>
      <tr style="border-top:1px solid rgba(0,200,255,0.08)">
        <td style="padding:8px 0;color:#64748b;font-size:0.76rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;vertical-align:top">Subjek</td>
        <td style="padding:8px 0;color:#e2e8f0;font-weight:600">${s(subject)}</td>
      </tr>
    </table>
    <p style="color:#64748b;font-size:0.76rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;margin:0 0 8px">Pesan</p>
    <div style="background:#1a2235;border-radius:12px;padding:16px;border-left:3px solid #00c8ff;color:#cbd5e1;line-height:1.7;font-size:0.94rem;white-space:pre-wrap">${s(message)}</div>
    <div style="margin-top:22px;text-align:center">
      <a href="${replyHref}" style="display:inline-block;background:linear-gradient(135deg,#00c8ff,#3b82f6);color:#080d18;text-decoration:none;padding:11px 26px;border-radius:10px;font-weight:700;font-size:0.9rem">Balas Pesan</a>
    </div>
  </div>
  <p style="text-align:center;color:#475569;font-size:0.72rem;margin-top:12px">Dikirim dari Portfolio Contact Form</p>
</div>
</body>
</html>`
}
