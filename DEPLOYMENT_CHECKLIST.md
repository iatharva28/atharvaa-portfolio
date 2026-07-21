# Vercel Deployment Checklist - Quick Reference

## Before You Deploy
- [ ] Code pushed to GitHub/GitLab/Bitbucket
- [ ] `npm run build` passes locally
- [ ] `npm run lint` passes locally  
- [ ] Health endpoint works: `curl localhost:3000/api/health`

## Vercel Dashboard Setup
- [ ] Import repository from Git
- [ ] Framework: Next.js (auto-detected)
- [ ] Build Command: `npm run build`
- [ ] Output Directory: `.next/standalone` (auto-detected from next.config.ts)
- [ ] Install Command: `npm install`

## Environment Variables (Required)
- [ ] `DATABASE_URL` = `file:./db/custom.db` (for SQLite)
  - **OR** PostgreSQL URL from Neon/Supabase for production

## Deploy
- [ ] Click "Deploy"
- [ ] Wait 2-3 minutes
- [ ] Get your `https://xxx.vercel.app` URL

## Verify Deployment
- [ ] Homepage loads: `https://xxx.vercel.app/`
- [ ] Health check: `https://xxx.vercel.app/api/health` → `{"status":"healthy",...}`
- [ ] Resume download works
- [ ] Profile image loads
- [ ] All sections render (About, Experience, Projects, Skills, Education, Contact)

## After First Deploy
- [ ] Add custom domain (optional): Settings → Domains
- [ ] Enable Vercel Analytics (free): Settings → Analytics
- [ ] Enable Speed Insights (free): Settings → Speed Insights
- [ ] Set up preview deployments for PRs (automatic)

## Future Updates
Just push to main:
```bash
git add .
git commit -m "Your changes"
git push origin main
# Vercel auto-deploys!
```

## Need Production Database? (Recommended)
1. Sign up at https://neon.tech (free Postgres)
2. Create project → copy connection string
3. Vercel Dashboard → Settings → Environment Variables
4. Add `DATABASE_URL` = `postgresql://...` (all environments)
5. Update `prisma/schema.prisma`: `provider = "postgresql"`
6. Run locally: `npx prisma migrate dev`
7. Push to Git → Auto-deploys with Postgres!

---

**Your project is ready!** 🎉
Follow the checklist above and you'll be live in 5 minutes.