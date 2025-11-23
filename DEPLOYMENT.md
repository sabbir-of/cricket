# TSL Cricket Website - Deployment Guide

This guide will help you deploy the Taronno Super League website to various platforms.

## 🚀 Quick Deployment Options

### Option 1: Vercel (Easiest - Recommended)

**Why Vercel?**
- Built by Next.js creators
- Zero configuration
- Automatic HTTPS
- Free hosting
- Lightning fast CDN

**Steps:**

1. **Install Vercel CLI (Optional)**
```bash
npm install -g vercel
```

2. **Deploy via CLI**
```bash
cd tsl-cricket
vercel
```

3. **Deploy via Website**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import from GitHub (push your code first)
   - Click "Deploy"
   - Done! 🎉

**Your site will be live at**: `https://your-project-name.vercel.app`

### Option 2: Netlify

**Steps:**

1. **Build the project**
```bash
npm install
npm run build
```

2. **Deploy**
   - Go to [netlify.com](https://netlify.com)
   - Drag & drop the `out` folder
   - Or connect GitHub repository
   - Done! 🎉

**Your site will be live at**: `https://your-site-name.netlify.app`

### Option 3: GitHub Pages (Free)

**Steps:**

1. **Create GitHub Repository**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/tsl-cricket.git
git push -u origin main
```

2. **Update next.config.js** (if deploying to subdirectory)
```javascript
const nextConfig = {
  output: 'export',
  basePath: '/tsl-cricket', // YOUR REPO NAME
  images: { unoptimized: true },
  trailingSlash: true,
}
```

3. **Build and Deploy**
```bash
npm run build
```

4. **Push `out` folder to gh-pages branch**
```bash
git subtree push --prefix out origin gh-pages
```

5. **Enable GitHub Pages**
   - Go to repository Settings
   - Navigate to Pages
   - Source: Deploy from branch
   - Branch: gh-pages / root
   - Save

**Your site will be live at**: `https://YOUR_USERNAME.github.io/tsl-cricket`

## 🔧 Pre-Deployment Checklist

- [ ] All team data is correct in `data/tournamentData.ts`
- [ ] Player information is updated
- [ ] Match schedule is finalized
- [ ] Tournament dates are accurate
- [ ] Contact information is correct
- [ ] Test on mobile devices
- [ ] Run `npm run build` locally to check for errors

## 📝 Post-Deployment Tasks

### 1. Update Match Scores
Edit `data/tournamentData.ts`:
```typescript
{
  id: 'match1',
  status: 'completed',
  result: {
    winner: 'team1',
    score: {
      team1: { runs: 75, wickets: 3, overs: 7 },
      team2: { runs: 68, wickets: 6, overs: 7 }
    },
    manOfTheMatch: 'Player Name'
  }
}
```

Then redeploy:
```bash
git add .
git commit -m "Update match scores"
git push
```

### 2. Update Points Table
Edit team data:
```typescript
{
  id: 'team1',
  wins: 2,
  losses: 1,
  points: 4, // 2 points per win
}
```

### 3. Continuous Updates
- Vercel/Netlify: Automatic deployment on git push
- GitHub Pages: Run build and push commands again

## 🌐 Custom Domain Setup

### Vercel Custom Domain

1. Go to your project on Vercel
2. Click "Settings" → "Domains"
3. Add your custom domain (e.g., tsl-cricket.com)
4. Follow DNS configuration instructions
5. Done!

### Netlify Custom Domain

1. Go to "Domain Settings"
2. Click "Add custom domain"
3. Follow DNS setup instructions

## 📊 Analytics Setup (Optional)

### Google Analytics

1. Get your GA tracking ID
2. Add to `app/layout.tsx`:
```typescript
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_TRACKING_ID"></script>
```

## 🔐 Environment Variables

If you add API integrations, create `.env.local`:
```
NEXT_PUBLIC_API_KEY=your_api_key
NEXT_PUBLIC_API_URL=https://api.example.com
```

**Never commit `.env.local` to git!**

## 🐛 Troubleshooting

### Build Errors

**Error: Module not found**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Error: Out of memory**
```bash
NODE_OPTIONS=--max_old_space_size=4096 npm run build
```

### Deployment Issues

**Vercel: Build failed**
- Check build logs in Vercel dashboard
- Ensure all dependencies are in package.json
- Test `npm run build` locally first

**Netlify: Site not updating**
- Clear cache and redeploy
- Check if build command is correct: `npm run build`

**GitHub Pages: 404 errors**
- Ensure `basePath` in next.config.js matches repo name
- Check if gh-pages branch exists
- Verify GitHub Pages is enabled in settings

## 📱 Mobile Optimization

The site is already mobile-optimized, but verify:
- All pages load on mobile
- Images are properly sized
- Navigation works on touch devices
- Forms are mobile-friendly

## 🚀 Performance Tips

1. **Optimize Images**: Use WebP format
2. **Enable Caching**: Configured automatically
3. **CDN**: Vercel/Netlify provide global CDN
4. **Minimize Bundles**: Remove unused dependencies

## 📈 Monitoring

### Check Site Health

1. **Google PageSpeed Insights**: https://pagespeed.web.dev
2. **GTmetrix**: https://gtmetrix.com
3. **Lighthouse**: Built into Chrome DevTools

### Uptime Monitoring (Free)

- **UptimeRobot**: https://uptimerobot.com
- **Pingdom**: https://pingdom.com

## 🔄 Making Updates

### Update Player Data
1. Edit `data/tournamentData.ts`
2. Commit and push
3. Site updates automatically

### Add New Features
1. Create new page in `app/` directory
2. Add link to navigation
3. Test locally
4. Deploy

## 📞 Support

If you encounter issues:

1. Check the README.md
2. Review this deployment guide
3. Check platform-specific docs:
   - [Vercel Docs](https://vercel.com/docs)
   - [Netlify Docs](https://docs.netlify.com)
   - [Next.js Docs](https://nextjs.org/docs)

## ✅ Final Checklist

- [ ] Site deployed successfully
- [ ] All pages load correctly
- [ ] Mobile responsive
- [ ] Data is accurate
- [ ] Links work properly
- [ ] Forms submit (if any)
- [ ] Analytics setup (optional)
- [ ] Custom domain configured (optional)
- [ ] SSL/HTTPS enabled (automatic on Vercel/Netlify)
- [ ] Shared with tournament organizers

---

**Congratulations! Your TSL Cricket website is now live! 🎉**
