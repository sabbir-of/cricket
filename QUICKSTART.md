# 🚀 TSL Cricket Website - Quick Start Guide

Get your Taronno Super League website up and running in 5 minutes!

## ⚡ Super Quick Start (3 Steps)

### Step 1: Install Node.js
If you don't have Node.js installed:
- Download from [nodejs.org](https://nodejs.org)
- Install the LTS version (recommended)
- Verify installation: Open terminal/command prompt and type:
  ```bash
  node --version
  ```

### Step 2: Install & Run

Open terminal in the project folder and run:

```bash
npm install
npm run dev
```

### Step 3: Open Browser

Go to: **http://localhost:3000**

🎉 **That's it! Your website is running!**

---

## 📋 What's Included

### ✅ Complete Website Features
- Homepage with tournament info
- 6 Teams with full profiles
- 60+ Players directory
- Match schedule & fixtures
- Live score page (API-ready)
- Points table
- Fully responsive (mobile/tablet/desktop)

### ✅ All Player Data Included
From your spreadsheet, all players are organized into teams:
- **Team 1 (Setu Shari House)**: Rafi, Nayem, Shojib, Sabbir, Diganto, Siam
- **Team 2 (SS Gadget)**: Emran, Arif, Moshiur, Ridan, Mizan, Rabby
- **Team 3 (Shafin Traders)**: Arafat, Deep, Rafi jr, Asadulla, Shohag, Robin
- **Team 4 (Mokka Shuta Ghor)**: Ali, Rejoan, Rubel, Rakib Rayhan, Torikul, Jihad
- **Team 5 (Israt Telecom)**: Mehedi, Imran, Rakib, Niloy, Shayed, Jony
- **Team 6 (Friends Zone)**: Rifat, Riyad, Shuvo jr, Shuvo godi, Jubayer, Shuvo boro

**Plus 30+ additional players** available in the data file for reserves or expansion.

---

## 🎨 Customization Quick Tips

### Update Match Scores (After Game)

1. Open `data/tournamentData.ts`
2. Find your match
3. Change status to `'completed'`
4. Add result:
```typescript
result: {
  winner: 'team1',
  score: {
    team1: { runs: 75, wickets: 3, overs: 7 },
    team2: { runs: 68, wickets: 6, overs: 7 }
  },
  manOfTheMatch: 'Player Name'
}
```
5. Save & refresh browser

### Update Points Table

Edit team wins/losses in `data/tournamentData.ts`:
```typescript
{
  name: 'Setu Shari House',
  wins: 2,    // Update this
  losses: 1,  // Update this
  points: 4,  // Win = 2 points
}
```

---

## 🌐 Deploy to Internet (Make it Live!)

### Option A: Vercel (Easiest - FREE)

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "Add New Project"
4. Import your repository
5. Click "Deploy"
6. **Done!** Your site is live at `https://your-site.vercel.app`

### Option B: Netlify (Also Easy - FREE)

1. Run: `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag & drop the `out` folder
4. **Done!** Your site is live!

---

## 📁 Project Structure (For Reference)

```
tsl-cricket/
├── app/                    # All pages
│   ├── page.tsx           # Homepage
│   ├── teams/             # Teams section
│   ├── players/           # Players directory
│   ├── matches/           # Match fixtures
│   ├── live-score/        # Live scores
│   └── points-table/      # Standings
├── data/
│   └── tournamentData.ts  # ⭐ EDIT THIS FILE for updates
├── README.md              # Full documentation
├── ADMIN_GUIDE.md         # Non-technical guide
└── DEPLOYMENT.md          # Deployment guide
```

---

## 🔧 Common Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

---

## 📱 Testing Checklist

Before going live, check:

- [ ] Homepage loads correctly
- [ ] All 6 teams are visible
- [ ] Player pages show correct data
- [ ] Match schedule is accurate
- [ ] Tournament date is correct (Dec 13, 2024)
- [ ] Mobile view works (resize browser)
- [ ] All navigation links work

---

## 🎯 Next Steps

1. **Test Everything**: Click through all pages
2. **Update Data**: Add real match schedule
3. **Deploy**: Make it live on Vercel/Netlify
4. **Share**: Send link to players and fans!

---

## 📚 Full Documentation

For detailed guides, see:
- **README.md** - Complete documentation
- **ADMIN_GUIDE.md** - How to update match scores (non-technical)
- **DEPLOYMENT.md** - Detailed deployment instructions

---

## 🆘 Troubleshooting

### Can't run `npm install`?
- Make sure Node.js is installed
- Try: `npm install --legacy-peer-deps`

### Port 3000 already in use?
- Change port: `npm run dev -- -p 3001`

### Changes not showing?
- Hard refresh: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)

### Build errors?
- Delete `node_modules` and `.next` folders
- Run `npm install` again

---

## 🎉 You're All Set!

Your TSL Cricket website is ready to go. Have an amazing tournament!

**Questions?** Check the detailed guides in the project folder.

---

**Built for Taronno Super League 2024 by JuboShomaj** 🏏
