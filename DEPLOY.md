# SafeLearn — Deployment Guide

## Prerequisites
- Node.js 18+
- Supabase account (free tier works)
- (Optional) Supabase CLI for edge functions

---

## 1. Supabase Setup

1. Create a new project at https://supabase.com
2. Go to **SQL Editor** and run the full contents of:
   `supabase/migrations/001_schema.sql`
3. Copy your project URL and anon key from **Settings → API**

---

## 2. Environment Variables

```bash
cp .env.example .env
# Edit .env:
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

---

## 3. Create Your Super Admin

In Supabase **Authentication → Users**, create a new user (your email + password).

Then in **SQL Editor**:
```sql
INSERT INTO profiles (id, full_name, employee_no, role)
VALUES (
  '<paste-auth-user-id-here>',
  'Your Full Name',
  'ADMIN-001',
  'super_admin'
);
```

---

## 4. Deploy Edge Functions (for admin management)

```bash
npm install -g supabase
supabase login
supabase link --project-ref your-project-ref

# Copy the edge function content into proper .ts files:
supabase functions new create-admin
supabase functions new revoke-admin

# Then deploy:
supabase functions deploy create-admin
supabase functions deploy revoke-admin
```

---

## 5. Install & Run

```bash
npm install
npm run dev       # development
npm run build     # production build → dist/
npm run preview   # preview production build
```

---

## 6. Deploy to Production

### Vercel (recommended — free)
```bash
npm install -g vercel
vercel --prod
# Set env vars in Vercel dashboard
```

### Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

### Nginx / VPS
```bash
npm run build
# Serve the dist/ folder
# nginx config:
server {
    listen 80;
    root /var/www/safelearn/dist;
    index index.html;
    location / { try_files $uri $uri/ /index.html; }
}
```

---

## 7. Adding Modules & Questions

Use the Supabase **Table Editor** or SQL to insert modules and questions:

```sql
-- Add a question to an existing module
INSERT INTO questions (module_id, body, options, sort_order)
VALUES (
  '<module-uuid>',
  'What is the first step when discovering a fire?',
  '[
    {"id":"a","text":"Call a colleague","correct":false},
    {"id":"b","text":"Activate the nearest alarm","correct":true},
    {"id":"c","text":"Try to extinguish it yourself","correct":false},
    {"id":"d","text":"Leave the building immediately","correct":false}
  ]'::jsonb,
  1
);
```

---

## 8. Offline Sync

The app uses IndexedDB + a PWA service worker. When a trainee completes an assessment offline:
- The attempt is saved to IndexedDB immediately
- A sync indicator shows pending count in the sidebar
- On reconnect, all pending attempts auto-upload to Supabase

No configuration needed — it works automatically.

---

## Feature Summary

| Feature | Status |
|---|---|
| Super admin role (only creates admins) | ✅ |
| Admin/trainee login with roles | ✅ |
| Video skip-lock + watch time tracking | ✅ |
| Digital declaration before quiz | ✅ |
| Randomised questions + shuffled answers | ✅ |
| Offline attempt queue + auto-sync | ✅ |
| Manager heatmap (who passed what) | ✅ |
| Automated escalation alerts | ✅ |
| PDF certificate download | ✅ |
| Certificate expiry tracking | ✅ |
| Verification code per certificate | ✅ |
| PWA installable on mobile | ✅ |
| RLS: users can't see others' data | ✅ |
