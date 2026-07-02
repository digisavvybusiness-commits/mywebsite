# Namastey Homes — Static Website

Fully self-contained HTML/CSS/JS. Works on **any** web host (GoDaddy, Hostinger, cPanel, Bluehost, Netlify, Vercel, GitHub Pages, S3, or a simple folder on your VPS).

## Files
- `index.html` — the whole page
- `styles.css` — custom styles
- `script.js` — mobile menu, form UX, scroll behaviour
- `assets/logo.png` — your logo

## How to host on shared hosting (GoDaddy / Hostinger / cPanel)

1. Log into your hosting control panel (cPanel).
2. Open **File Manager** → go to `public_html`.
3. Upload the entire contents of this folder (not the folder itself) into `public_html`.
4. Visit your domain — the site is live.

## Contact form (important — one-time setup)

The form uses **FormSubmit.co** (free, no signup) to email submissions to `namasteyhomes@gmail.com`.

**First-time activation:**
1. Visit your live site and submit the form once with a test entry.
2. FormSubmit will send a confirmation email to `namasteyhomes@gmail.com` — open it and click the **"Confirm your email"** link.
3. From then on, every form submission auto-forwards to your inbox with all the property details.

To change the recipient email, edit `index.html` and replace `namasteyhomes@gmail.com` in the form `action` attribute.

## Change the WhatsApp number

Open `index.html`, find `wa.me/919990836740` and `tel:+919990836740`, and replace with your number (country code + number, no plus sign for WhatsApp).

## Change the logo

Replace `assets/logo.png` with your new logo (same filename, PNG format, transparent background works best).

## Test locally

Just double-click `index.html` — it opens in your browser. No build, no server needed.
