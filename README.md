# CAFO website + content management dashboard

A Next.js website with a PostgreSQL-backed content management dashboard powered by Drizzle ORM.

## 1. Install

```bash
npm install
```

## 2. Configure PostgreSQL

Copy `.env.example` to `.env.local` and paste your own PostgreSQL connection string into `DATABASE_URL` (for example, from Neon, Supabase or another PostgreSQL provider).

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require
```

Do not commit `.env.local` or expose these values in browser code.

## 3. Create the database tables and first admin

```bash
npm run db:migrate
npm run db:images:migrate
npm run db:admin:bootstrap
```

The migration command creates the content, admin-user, session, and image tables. The image migration stores the built-in public photos in PostgreSQL and converts existing public content image references into database-backed images. The bootstrap command creates the first administrator only when no active administrator exists. It reads optional `ADMIN_EMAIL` and `ADMIN_PASSWORD` values from `.env` or `.env.local`; if either is missing, it asks for the email or securely prompts for the password. Remove the seed password from the environment file after bootstrapping. Create and manage additional administrator or editor accounts from **Manage users** in the dashboard. There is no public registration.

## 4. Run

```bash
npm run dev
```

Open `http://localhost:3000/admin/login`, sign in with the first admin account, and edit the site. The site automatically displays built-in starter content until you save changes in the dashboard. Deploy with the same database configuration on your hosting provider.

## Dashboard features

- Add and edit multiple home page welcome slides, including headings, descriptions, images and button text
- About section and mission statement
- Add, edit and remove programs, including their descriptions and images
- Edit objectives and districts in the Our Work section
- Update contact email, address and contact-page copy
- Add, edit and remove news items; set `published` to `true` to display them on the home page
- Upload JPG, PNG, WEBP and GIF images (up to 4 MB) directly into PostgreSQL
- Manage admin users, contact email (SMTP) and footer social media links from **Settings** in the dashboard

The **Settings** page lets an administrator save SMTP credentials for the contact form. Google SMTP (`smtp.gmail.com`, port 465) is pre-filled, and another mail service can be selected or entered manually. Saved dashboard SMTP settings take priority over the SMTP environment variables. Social media fields accept a full link or a handle; empty fields stay hidden in the footer.

The dashboard provides guided forms for each content area. You can add or remove program details, objectives, districts, and news stories using ordinary form controls. Upload an image directly from the field where it will be used; no JSON editing or copying image URLs is needed.

## Notes

- Drizzle ORM uses the `DATABASE_URL` value from the server environment only.
- Uploaded image bytes are stored in the `site_images` PostgreSQL table and served from `/api/uploads/<image-id>`, so uploads persist across deployments and work on Vercel without writing to the local filesystem.
- Admin passwords are stored as scrypt hashes. Database-backed sessions expire after 12 hours and can be revoked by deactivating an account or resetting its password.
- Admin sessions use HTTP-only, SameSite cookies. Use HTTPS in production and protect database access.
