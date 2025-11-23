# TSL Admin Guide - How to Update the Website

This guide is for non-technical administrators who need to update match scores, player information, and other tournament data.

## 📋 Table of Contents

1. [Updating Match Scores](#updating-match-scores)
2. [Updating Points Table](#updating-points-table)
3. [Adding New Players](#adding-new-players)
4. [Updating Team Information](#updating-team-information)
5. [Adding New Matches](#adding-new-matches)
6. [Publishing Changes](#publishing-changes)

---

## 🏏 Updating Match Scores

### Step 1: Open the Data File

1. Open your project in a code editor (VS Code recommended)
2. Navigate to: `data/tournamentData.ts`
3. Find the `matches` section

### Step 2: Find Your Match

Look for the match ID. For example:
```typescript
{
  id: 'match1',
  team1: 'team1', // Setu Shari House
  team2: 'team2', // SS Gadget
  date: '2024-12-13',
  time: '09:00 AM',
  venue: 'Taronno Cricket Ground',
  status: 'upcoming', // ← Change this!
}
```

### Step 3: Update Match Status

**Before the match:**
```typescript
status: 'upcoming',
```

**During the match:**
```typescript
status: 'live',
```

**After the match:**
```typescript
status: 'completed',
```

### Step 4: Add Match Result

When match is completed, add the result:

```typescript
{
  id: 'match1',
  team1: 'team1',
  team2: 'team2',
  date: '2024-12-13',
  time: '09:00 AM',
  venue: 'Taronno Cricket Ground',
  status: 'completed', // ← Changed to completed
  result: { // ← ADD THIS SECTION
    winner: 'team1', // The winning team ID
    score: {
      team1: {
        runs: 75,      // Total runs scored
        wickets: 3,    // Wickets lost
        overs: 7       // Overs played
      },
      team2: {
        runs: 68,
        wickets: 6,
        overs: 7
      }
    },
    manOfTheMatch: 'Rafi' // Player name
  }
}
```

### Example: Complete Match Update

**Before:**
```typescript
{
  id: 'match1',
  team1: 'team1',
  team2: 'team2',
  status: 'upcoming',
}
```

**After:**
```typescript
{
  id: 'match1',
  team1: 'team1',
  team2: 'team2',
  status: 'completed',
  result: {
    winner: 'team1',
    score: {
      team1: { runs: 75, wickets: 3, overs: 7 },
      team2: { runs: 68, wickets: 6, overs: 7 }
    },
    manOfTheMatch: 'Rafi'
  }
}
```

---

## 📊 Updating Points Table

### Step 1: Find Team Data

In `data/tournamentData.ts`, find the team:

```typescript
{
  id: 'team1',
  name: 'Setu Shari House',
  shortName: 'SSH',
  wins: 0,      // ← Update this
  losses: 0,    // ← Update this
  points: 0,    // ← Update this
}
```

### Step 2: Update Win/Loss Records

**After a win:**
```typescript
{
  id: 'team1',
  name: 'Setu Shari House',
  wins: 1,      // Increased by 1
  losses: 0,
  points: 2,    // Win = 2 points
}
```

**After a loss:**
```typescript
{
  id: 'team2',
  name: 'SS Gadget',
  wins: 0,
  losses: 1,    // Increased by 1
  points: 0,    // Loss = 0 points
}
```

### Points System
- **Win**: 2 points
- **Tie/No Result**: 1 point
- **Loss**: 0 points

---

## 👥 Adding New Players

### Step 1: Find Team's Player Array

```typescript
{
  id: 'team1',
  name: 'Setu Shari House',
  players: [ // ← Add new player here
    { id: 'p1', name: 'Rafi', role: 'All-rounder', jerseyNumber: 1 },
    { id: 'p2', name: 'Nayem', role: 'Batsman', jerseyNumber: 2 },
  ]
}
```

### Step 2: Add New Player

```typescript
players: [
  { id: 'p1', name: 'Rafi', role: 'All-rounder', jerseyNumber: 1 },
  { id: 'p2', name: 'Nayem', role: 'Batsman', jerseyNumber: 2 },
  // NEW PLAYER ↓
  { 
    id: 'p7',                    // Unique ID
    name: 'New Player Name',     // Player's name
    role: 'Batsman',            // Role (see roles below)
    jerseyNumber: 7,            // Jersey number
    contact: '+880 1XXX-XXXXXX' // Optional phone number
  },
]
```

### Player Roles
Choose from:
- `'Batsman'`
- `'Bowler'`
- `'All-rounder'`
- `'Wicketkeeper'`

---

## 🏆 Updating Team Information

### Change Team Colors

```typescript
{
  id: 'team1',
  name: 'Setu Shari House',
  colors: {
    primary: '#FF6B6B',   // Main color (hex code)
    secondary: '#4ECDC4'  // Secondary color (hex code)
  }
}
```

**Finding Color Codes:**
- Use [Google Color Picker](https://www.google.com/search?q=color+picker)
- Or [Coolors.co](https://coolors.co)

---

## 📅 Adding New Matches

### Step 1: Go to Matches Array

Find `export const matches: Match[] = [` section

### Step 2: Add New Match

```typescript
{
  id: 'match7',              // Unique ID (increment number)
  team1: 'team1',           // First team ID
  team2: 'team3',           // Second team ID
  date: '2024-12-15',       // Date (YYYY-MM-DD)
  time: '03:00 PM',         // Time
  venue: 'Taronno Cricket Ground',
  status: 'upcoming',       // Always start with 'upcoming'
}
```

---

## 🚀 Publishing Changes

### Method 1: Automatic (Vercel/Netlify)

1. **Save your changes** (Ctrl+S or Cmd+S)
2. **Commit to Git:**
   ```bash
   git add .
   git commit -m "Updated match scores"
   git push
   ```
3. **Wait 1-2 minutes** - Your site will update automatically!

### Method 2: Manual Rebuild

If using GitHub Pages:
```bash
npm run build
git subtree push --prefix out origin gh-pages
```

---

## ✅ Quick Reference Cheat Sheet

### Match Status Values
| Status | When to Use |
|--------|------------|
| `'upcoming'` | Match not started |
| `'live'` | Match in progress |
| `'completed'` | Match finished |

### Team IDs
| ID | Team Name |
|----|-----------|
| `'team1'` | Setu Shari House |
| `'team2'` | SS Gadget |
| `'team3'` | Shafin Traders |
| `'team4'` | Mokka Shuta Ghor |
| `'team5'` | Israt Telecom |
| `'team6'` | Friends Zone |

### Points Calculation
- Each **win** = **2 points**
- Each **tie** = **1 point**
- Each **loss** = **0 points**

---

## 🆘 Common Issues

### Issue: Changes not showing on website

**Solution:**
1. Make sure you saved the file (Ctrl+S)
2. Commit and push to Git
3. Wait 1-2 minutes for deployment
4. Clear browser cache (Ctrl+Shift+R)

### Issue: Syntax error after editing

**Solution:**
1. Check for missing commas
2. Check for missing closing brackets `}`
3. Make sure text is in quotes: `'like this'`
4. Numbers don't need quotes: `75` not `'75'`

### Issue: Team not showing in points table

**Solution:**
1. Make sure wins/losses/points are updated
2. Verify team data is complete
3. Save and redeploy

---

## 📞 Need Help?

If you're stuck:
1. Double-check this guide
2. Look at existing examples in the data file
3. Contact your web developer
4. Keep a backup before making changes!

---

## 💡 Pro Tips

1. **Always save before testing** (Ctrl+S)
2. **Make one change at a time** - easier to fix if something breaks
3. **Keep a backup** - copy the file before major changes
4. **Test locally first** - run `npm run dev` to see changes before publishing
5. **Use proper formatting** - keep indentation consistent

---

**Good luck with your tournament! 🏏🎉**
