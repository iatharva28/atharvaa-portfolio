# Vercel Deployment Guide for Next.js Portfolio
## Complete End-to-End Steps for First-Time Vercel Users

---

## 📋 Prerequisites Checklist

- [ ] GitHub/GitLab/Bitbucket account
- [ ] Code pushed to a Git repository
- [ ] Vercel account (free at vercel.com)
- [ ] Node.js 18+ installed locally
- [ ] Project builds successfully locally (`npm run build`)

---

## 🔧 Pre-Deployment Fixes (Already Done)

Your project needed these fixes which I've already applied:

| Issue | Fix Applied |
|-------|-------------|
| Missing `/api/health` endpoint | Created `src/app/api/health/route.ts` |
| SQLite database path incorrect | Updated `.env` to `DATABASE_URL=file:./db/custom.db` |
| Database not copied to standalone | Added `mkdir -p .next/standalone/db && cp db/custom.db .next/standalone/db/` to build script |

**Verify locally one more time:**
```bash
npm run build
# Then test the standalone build
DATABASE_URL="file:./db/custom.db" NODE_ENV=production node .next/standalone/server.js
# In another terminal:
curl http://localhost:3000/api/health
# Should return: {"status":"healthy","database":"connected",...}
```

---

## 🚀 Step-by-Step Vercel Deployment

### Step 1: Push to GitHub
```bash
cd /Users/atharvahonkhambe/Desktop/Atharvaa_Portfolio
git add .
git commit -m "Add health check endpoint, fix database path for Vercel"
git push origin main
```

### Step 2: Connect to Vercel

**Option A: Via Vercel Dashboard (Recommended for Beginners)**
1. Go to https://vercel.com/dashboard
2. Click **"Add New..."** → **"Project"**
3. Click **"Import Git Repository"**
4. Select your GitHub/GitLab/Bitbucket account
5. Find and select `Atharvaa_Portfolio` repository
6. Click **"Import"**

**Option B: Via Vercel CLI**
```bash
npm i -g vercel
vercel login
vercel --prod
```

### Step 3: Configure Project Settings

In the Vercel import screen, verify these settings:

| Setting | Value |
|---------|-------|
| **Framework Preset** | Next.js (auto-detected) |
| **Build Command** | `npm run build` |
| **Output Directory** | `.next/standalone` |
| **Install Command** | `npm install` |
| **Development Command** | `npm run dev` |

> **Important:** Since your `next.config.ts` has `output: "standalone"`, Vercel automatically detects this and uses `.next/standalone` as output. If it doesn't auto-detect, manually set **Output Directory** to `.next/standalone`.

### Step 4: Add Environment Variables

**Critical Step:** In Vercel project settings, go to **Settings** → **Environment Variables** and add:

| Name | Value | Environment |
|------|-------|-------------|
| `DATABASE_URL` | `file:./db/custom.db` | Production, Preview, Development |

> ⚠️ **Note for SQLite on Vercel:** Vercel's serverless functions have a **read-only filesystem** except `/tmp`. SQLite file-based databases **won't persist** across deployments on Vercel's free tier. You have two options:
>
> **Option A (Quick, for portfolio only):** Keep SQLite but accept it resets on each deploy. Good for static portfolios.
> **Option B (Production-ready):** Migrate to a hosted database:
> - **PostgreSQL:** Neon (free tier), Supabase, Railway, PlanetScale
> - **MySQL:** PlanetScale, Railway
> - Update `prisma/schema.prisma` provider to `postgresql` or `mysql`
> - Use the connection string from your provider as `DATABASE_URL`

### Step 5: Deploy!

Click **"Deploy"** and wait 2-3 minutes. You'll get a URL like `https://atharvaa-portfolio.vercel.app`

---

## 🔍 Post-Deployment Verification

Run these checks on your deployed URL:

```bash
# Health check
curl https://your-project.vercel.app/api/health

# Homepage
curl -s https://your-project.vercel.app/ | head -20

# Check all routes
curl -s https://your-project.vercel.app/robots.txt
curl -s https://your-project.vercel.app/sitemap.xml
```

Expected health response:
```json
{
  "status": "healthy",
  "timestamp": "2026-07-21T...",
  "uptime": 123.45,
  "database": "connected",
  "environment": "production"
}
```

---

## 🛠️ Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| **Build fails: "output: standalone not found"** | Ensure `next.config.ts` has `output: "standalone"` and build command is `npm run build` |
| **Database connection fails** | SQLite doesn't persist on Vercel. Use Neon/PostgreSQL for production. |
| **Images not loading** | Add `images.remotePatterns` in `next.config.ts` for external images |
| **Environment variables not working** | Redeploy after adding env vars (Settings → Deployments → Redeploy) |
| **404 on API routes** | Check `next.config.ts` doesn't have `output: "export"` (conflicts with API routes) |

---

## 🔄 Future Deployments (Automatic)

Once connected to Git:
1. Push to `main` branch → Auto-deploys to **Production**
2. Push to any other branch → Creates **Preview Deployment**
3. Pull Requests → Creates **Preview Deployment** with unique URL

**No manual steps needed after initial setup!**

---

## 📦 Production Database Recommendation (Free Tiers)

| Provider | Free Tier | Best For |
|----------|-----------|----------|
| **Neon** | 512 MB Postgres | Serverless Postgres, branches |
| **Supabase** | 500 MB Postgres | Auth + DB + Realtime |
| **Railway** | $5 credit/month | Simple managed DBs |
| **PlanetScale** | 1 DB, 1B rows/mo | MySQL, branching |
| **Turso** | 500 DBs, 1 GB | SQLite at edge (libSQL) |

**Quick Neon setup:**
1. Go to https://neon.tech → Sign up
2. Create project → Copy connection string
3. In Vercel: Add `DATABASE_URL=postgresql://...` env var
4. In `prisma/schema.prisma`: Change `provider = "postgresql"`
5. Run locally: `npx prisma migrate dev` then push

---

## 📝 Quick Reference Card

```bash
# Local development
npm run dev          # http://localhost:3000

# Local production test
npm run build
DATABASE_URL="file:./db/custom.db" NODE_ENV=production node .next/standalone/server.js

# Deploy to Vercel (after initial setup)
git push origin main  # That's it!

# Check deployment status
vercel ls             # CLI: list deployments
vercel logs <url>     # CLI: view logs
```

---

## 🎯 Your Project Status

✅ **Build passes** - `npm run build` succeeds  
✅ **Health endpoint works** - `/api/health` returns healthy status  
✅ **Database connects** - SQLite works locally  
✅ **Standalone output** - `next.config.ts` has `output: "standalone"`  
✅ **Security headers** - Configured in `next.config.ts`  
✅ **Static assets** - Copied to standalone build  

**Next:** Push to GitHub and import in Vercel Dashboard!

---

## 💡 Pro Tips for Next Projects

1. **Use Vercel CLI for local testing:** `vercel dev` runs your project with Vercel's environment locally
2. **Preview deployments:** Every PR gets a live URL for review
3. **Edge Functions:** Add `export const runtime = 'edge'` to API routes for faster cold starts
4. **Analytics:** Enable Vercel Analytics in dashboard for free page views
5. **Speed Insights:** Enable in dashboard for Core Web Vitals monitoring

---

**Need help?** Check Vercel docs: https://vercel.com/docs/frameworks/nextjs
Or run `vercel --help` for CLI commands.