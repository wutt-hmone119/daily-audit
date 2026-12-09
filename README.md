# နေ့စဉ် စာရင်းစစ်

ဝင်ပစ္စည်းနှင့် ထွက်ပစ္စည်း၊ လက်ကျန်၊ ငွေပေးချေမှု၊ မှတ်တမ်း၊ ရှာဖွေမှု၊ စစ်ထုတ်မှုနှင့် JSON/CSV ထုတ်ယူမှုတို့ကို မှတ်တမ်းတင်နိုင်သော နေ့စဉ် စာရင်းစစ် အက်ပ်။

## Run the application

1. Start the application with `npm start` or `start-app.bat`.
2. Open `http://localhost:8091/login.html`.
3. Sign in with a Gmail address.
4. Use the Dashboard, Audit Detail, and History pages to manage records.

The default password is `123456`.

## Features

- Inventory totals, stock filtering, and per-product movement details
- Add, view, edit, and delete audit records
- Incoming and outgoing item records
- Record a quick sale directly from the Dashboard with a default quantity of 3
- Merge matching product names in the stock summary and remove products while preserving History
- Payment and outstanding balance tracking
- Date and text search
- Audit history
- CSV export
- JSON import and export
- Offline PWA support
- IndexedDB local storage
- Automatic synchronization with MySQL

## Offline storage

Audit records are stored in the `daily-audit-local-v1` IndexedDB database.

- `deliveries` stores audit records and their `pending` or `synced` synchronization status.
- `deletions` stores record IDs awaiting server deletion.
- `auditEvents` stores create, update, payment, and delete snapshots for the History activity log.
- `credentials` stores an email, random salt, and SHA-256 password verifier.

Passwords are not stored in plaintext in localStorage or IndexedDB.

## PWA support

- `manifest.json` provides installable PWA metadata.
- `sw.js` caches application HTML, CSS, JavaScript, images, icons, and other static assets.
- `brand-logo.png` is used across the app; `icon-192.png` and `icon-512.png` provide the matching PWA icons.
- API requests are never served from the Service Worker cache.
- The application shows Online, Offline, and Connection restored statuses.
- Pending records synchronize automatically when server connectivity returns.

## Synchronization

The existing MySQL backend provides these APIs:

- `GET /api/deliveries`
- `POST /api/deliveries/sync`
- `GET /api/audit-events`
- `POST /api/audit-events/sync`
- `POST /api/account/login`
- `POST /api/account/change`
- `POST /api/account/reset`

Synchronization uses stable record IDs for idempotent upserts and explicit deleted IDs for safe removals.

## Project files

- `index.html` - Application entry redirect
- `Dashboard.html` / `Dashboard.css` - Dashboard
- `Aduit.html` / `Aduit.css` - Audit Detail page
- `History.html` / `History.css` - Audit history
- `app.js` - Audit CRUD, calculations, filtering, and synchronization
- `offline-db.js` - IndexedDB storage
- `auth.js` - Authentication and connection status
- `login.html` / `login.css` - Login page
- `change.html` / `change.css` - Password change page
- `server.js` - Node.js and MySQL server
- `schema.sql` - MySQL database schema
- `manifest.json` - PWA manifest
- `sw.js` - Service Worker
- `start-app.bat` - Windows startup script
