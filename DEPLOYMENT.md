# Deployment Guide for Ajit Photography Website

This guide will help you deploy your modernized photography website to Vercel (free hosting).

## Prerequisites

- GitHub account (free)
- Vercel account (free) - sign up at [vercel.com](https://vercel.com)
- Your code pushed to a Git repository

## Step 1: Push Code to GitHub

If you haven't already:

```bash
# Initialize git (if not done)
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit - modernized Ajit Photography website"

# Create new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/ajitphoto-v2.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy to Vercel

### Method 1: Using Vercel Dashboard (Easiest)

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Vercel will auto-detect Next.js settings:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`
5. Click "Deploy"
6. Wait 2-3 minutes for deployment to complete
7. Your site will be live at `https://your-project.vercel.app`

### Method 2: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy (from project directory)
vercel

# Follow prompts:
# - Set up and deploy? Y
# - Which scope? (Select your account)
# - Link to existing project? N
# - What's your project's name? ajitphoto-v2
# - In which directory is your code located? ./
# - Override settings? N

# For production deployment
vercel --prod
```

## Step 3: Configure Custom Domain (ajitphoto.com)

### In Vercel Dashboard:

1. Go to your project → Settings → Domains
2. Add domain: `ajitphoto.com`
3. Also add: `www.ajitphoto.com`
4. Vercel will provide DNS records

### Update DNS Settings:

Go to your domain registrar (GoDaddy, Namecheap, etc.) and add these DNS records:

#### For apex domain (ajitphoto.com):

**Option A - Using A Records:**
```
Type: A
Name: @
Value: 76.76.21.21
TTL: 3600
```

**Option B - Using CNAME (if supported):**
```
Type: CNAME
Name: @
Value: cname.vercel-dns.com
TTL: 3600
```

#### For www subdomain:

```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600
```

### Verification

- DNS changes can take 24-48 hours to propagate
- Check status in Vercel dashboard
- Once verified, Vercel automatically provisions SSL certificate

## Step 4: Configure Environment Variables (Optional)

If you add email service or other API integrations later:

1. Go to Project Settings → Environment Variables
2. Add variables like:
   - `RESEND_API_KEY` (for contact form emails)
   - `NEXT_PUBLIC_SITE_URL`
3. Redeploy for changes to take effect

## Automatic Deployments

Once connected to GitHub:
- **Every push to `main` branch** → Production deployment
- **Pull requests** → Preview deployments
- **All branches** → Preview URLs

## Build Status

Your site built successfully with these stats:

```
Route (app)                  Size     First Load JS
┌ ○ /                       182 B         111 kB
├ ○ /about                  166 B         108 kB
├ ○ /award-winners          182 B         111 kB
├ ○ /contact               1.2 kB         109 kB
├ ○ /gallery                182 B         111 kB
├ ○ /shows                  166 B         108 kB
└ ○ /whats-new              182 B         111 kB
```

All pages are statically generated (○) for optimal performance!

## Performance Tips

### Before Deploying:

1. **Optimize Images**:
   - Convert to WebP format
   - Resize to max 2400px wide
   - Compress using tools like [squoosh.app](https://squoosh.app)

2. **Update Content**:
   - Replace placeholder photos in `app/gallery/page.tsx`
   - Update About page with real biography
   - Add actual award information
   - Update show dates

3. **Test Locally**:
   ```bash
   npm run build
   npm start
   ```
   Visit `http://localhost:3000` to test production build

## Monitoring & Analytics

### Add Analytics (Optional):

1. **Vercel Analytics** (Free):
   ```bash
   npm install @vercel/analytics
   ```
   Add to `app/layout.tsx`:
   ```typescript
   import { Analytics } from '@vercel/analytics/react';

   // In return statement
   <Analytics />
   ```

2. **Google Analytics**: Add tracking code to `app/layout.tsx`

## Troubleshooting

### Build fails on Vercel

Check build logs in Vercel dashboard. Common issues:
- Missing dependencies: `npm install`
- TypeScript errors: Fix in code
- Image paths: Ensure all image paths are correct

### Domain not connecting

- Verify DNS records are correct
- Wait 24-48 hours for DNS propagation
- Check domain status in Vercel dashboard
- Ensure domain is unlocked at registrar

### Images not loading

- Images must be in `public/` directory
- Use paths starting with `/` (e.g., `/images/photo.jpg`)
- Ensure file names match exactly (case-sensitive)

## Rollback Deployment

If something goes wrong:

1. Go to Vercel dashboard → Deployments
2. Find previous working deployment
3. Click "..." → Promote to Production

## Cost

- **Vercel Free Tier** includes:
  - 100 GB bandwidth/month
  - Unlimited deployments
  - SSL certificates
  - Preview deployments
  - Perfect for photography portfolio!

## Next Steps After Deployment

1. ✅ Verify all pages load correctly
2. ✅ Test on mobile devices
3. ✅ Check navigation works
4. ✅ Test contact form (when integrated)
5. ✅ Set up email service for contact form
6. ✅ Add real photos and content
7. ✅ Share new URL with family and clients!

## Support

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment Guide](https://nextjs.org/docs/deployment)
- [DNS Configuration Help](https://vercel.com/docs/concepts/projects/domains)

---

Your website is production-ready and optimized for performance!
