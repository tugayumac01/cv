# Hüseyin Tugay Umaç • Premium Portfolio + CMS

Modern, premium, bilingual (EN/TR) personal portfolio website built with **Next.js App Router**, including a full **Admin Panel**, **Blog system**, and **database-backed site configuration**.

This project is designed for:
- recruiter review
- freelance client acquisition
- professional CV/portfolio presentation
- SEO-driven content growth

## Live Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide React
- PostgreSQL (`pg`)
- bcrypt password hashing (`bcryptjs`)

## Core Features

### Portfolio UI
- Premium dark theme UI with subtle motion and strong typography
- Fully responsive one-page layout
- Sticky navbar with active section tracking
- EN/TR language switcher
- WhatsApp direct action from contact phone card
- Downloadable CV button

### Content Sections
- Hero
- About
- Skills (Core + Additional groups)
- Experience timeline
- Project cards + delivered projects highlight
- Education + Languages
- Contact + contact form

### Admin Panel (`/admin`)
- Secure login (hash-supported password verification)
- Blog post CRUD
- Full site content management with DB persistence
- Guided Site Settings editor + JSON editor
- Manage:
  - personal info
  - hero copy (EN/TR)
  - about strengths (EN/TR)
  - core/additional skills
  - projects
  - experience (EN/TR)
  - education
  - languages
  - contact copy (EN/TR)
  - SEO metadata
  - section visibility and order (home/about/skills/experience/projects/education/contact)

### Blog + SEO
- Dynamic blog list/detail pages (`/blog`, `/blog/[slug]`)
- Server APIs for blog content
- Open Graph image route
- `robots.txt` and `sitemap.xml`
- JSON-LD Person schema

## Project Structure

```txt
src/
  app/
    admin/
      login/page.tsx
      page.tsx
    api/
      admin/
        login/route.ts
        logout/route.ts
        posts/route.ts
        posts/[slug]/route.ts
        site-config/route.ts
      blog/
        route.ts
        [slug]/route.ts
      contact/route.ts
      site-config/route.ts
    blog/
      page.tsx
      [slug]/page.tsx
    globals.css
    layout.tsx
    opengraph-image.tsx
    page.tsx
    robots.ts
    sitemap.ts
  components/
    admin/admin-panel.tsx
    about.tsx
    contact.tsx
    education.tsx
    experience.tsx
    footer.tsx
    hero.tsx
    navbar.tsx
    projects.tsx
    reveal.tsx
    section-heading.tsx
    skills.tsx
  lib/
    admin-auth.ts
    blog-store.ts
    data.ts
    db.ts
    i18n.ts
    site-config.ts
    site-config-store.ts
public/
  Huseyin-Tugay-Umac-CV.pdf
scripts/
  hash-admin-password.mjs
  setup-postgres-local.bat
```

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
cp .env.example .env.local
```

3. Configure `.env.local`:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/portfolio_db
RESEND_API_KEY=
CONTACT_TO_EMAIL=tugay.umac59@gmail.com
CONTACT_FROM_EMAIL=onboarding@resend.dev
ADMIN_PANEL_PASSWORD=
ADMIN_PASSWORD_HASH=
ADMIN_AUTH_SECRET=change_this_to_a_long_random_secret
```

4. Generate admin password hash:

```bash
npm run hash:admin -- yourStrongPassword
```

5. Run development server:

```bash
npm run dev
```

## Database Notes

- PostgreSQL is required.
- Blog and site settings tables are created automatically on first request.
- Local Docker helper exists at `scripts/setup-postgres-local.bat`.

## Build & Quality

```bash
npm run lint
npm run build
npm start
```

## Packaging

Source package can be created as zip (excluding heavy folders):

```bash
zip -r portfolio-source.zip . -x "node_modules/*" ".next/*" ".git/*"
```

## GitHub Publish

If your repository already exists on GitHub:

```bash
git init
git add .
git commit -m "feat: premium portfolio with admin cms, blog, seo and i18n"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

If `origin` already exists:

```bash
git remote set-url origin https://github.com/<username>/<repo>.git
git push -u origin main
```

## Security Recommendations

- Never commit `.env.local`
- Use a strong `ADMIN_AUTH_SECRET`
- Keep only `ADMIN_PASSWORD_HASH` in production
- Configure HTTPS in production

## Next Improvements (Optional)

- Media upload manager for project/blog images
- Rich text editor for blog content
- Contact request inbox inside admin
- Role-based admin accounts
- Analytics dashboard (traffic + conversions)
