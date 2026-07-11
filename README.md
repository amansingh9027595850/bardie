# PRIARA SCHOOL OF BEAUTY AND SALON

Salon website built with React + TanStack Router + Tailwind. Contact form goes through PHPMailer (Hostinger SMTP) and every submission gets logged to SQLite so nothing gets lost even if mail fails.

---

## Stack

- **Frontend** — React 19, TanStack Router, Tailwind v4, Vite 6
- **Package manager** — Bun
- **Backend** — PHP 8.1+, PHPMailer 6.x, SQLite 3
- **Mail** — Hostinger SMTP (`smtp.hostinger.com:465`, SSL)

---

## Running locally

```bash
bun install
bun run dev
```

> The PHP contact API won't run through Vite. If you need to test the form locally, point XAMPP or Laragon at the `public/` folder.

---

## Deploying to Hostinger

### What to upload

Run `bun run build` first. Then upload everything **inside** `dist/` directly into `public_html/` — not the `dist/` folder itself.

Your `public_html/` should end up looking like this:

```
public_html/
├── api/
│   ├── contact.php
│   └── admin.php
├── assets/
├── index.html
├── vendor/          ← composer install goes here
└── data/            ← auto-created, don't touch
```

### Setting up Composer (PHPMailer)

SSH into the server, go to `public_html/`, and run:

```bash
composer require phpmailer/phpmailer
```

That's it — no need to upload `composer.json` first. Composer will create it and pull in the vendor files automatically.

**No SSH?** Run it locally, then upload the generated `vendor/` folder to `public_html/` via FTP or File Manager.

### Mail credentials

Go to hPanel → Emails → Manage, grab your email credentials, then open `public/api/contact.php` and fill these in before building:

```php
define('SMTP_USERNAME', 'noreply@barbieeglam.com');
define('SMTP_PASSWORD', 'your-password-here');
```

Everything else (host, port, encryption) is already set.

### SQLite

Nothing to set up. The DB file gets created automatically at `public_html/data/inquiries.db` on the first form submit. If you want to browse the data, download that file and open it in [DB Browser for SQLite](https://sqlitebrowser.org/).

Table has: id, name, phone, email, service, preferred_time, message, ip_address, mail_sent (0/1), created_at.

### PHP extensions needed

These are on by default on Hostinger Business/Cloud. Worth checking if something breaks:

```bash
php -m | grep -E 'pdo_sqlite|openssl|mbstring|json'
```

Needs: `pdo_sqlite`, `openssl`, `mbstring`, `json`.

---

## Admin panel

Once deployed, you can view all inquiries at:

```
https://yourdomain.com/api/admin.php
```

**Default login:**
```
Username: glamview_ops
Password: Gl@m!nqu!ry#9Vx
```

Change these before going live. To get a new hash for a custom password, run this on the server:

```bash
php -r "echo password_hash('YourNewPassword', PASSWORD_BCRYPT);"
```

Then paste the output into `ADMIN_PASS_HASH` at the top of `admin.php`.

**What's in the panel:**
- Summary stats (total, sent, failed)
- Full inquiry table with search + pagination
- Badge showing whether mail actually went out per row
- CSV export

**Security stuff baked in:**
- bcrypt (cost 12) for password storage
- 3 wrong attempts locks you out for 15 minutes
- Session expires after 60 minutes idle
- CSRF tokens on logout and export

---

## Useful commands

```bash
bun run dev        # dev server
bun run build      # build → dist/
bun run lint       # biome lint
bun run format     # biome format
bun run check      # lint + format together
bun run test       # vitest

# run this once in public_html/ on the server
composer require phpmailer/phpmailer
```
