# CLEhub — Setup Guide
### Your personal CLE Compliance Tracker

---

## What's in this folder

```
clehub/
  src/
    App.jsx       ← The entire dashboard (all your CLE logic lives here)
    index.js      ← Entry point (don't edit this)
  public/
    index.html    ← The web page shell (don't edit this)
  package.json    ← App configuration
  SETUP.md        ← This file
```

---

## One-time setup (takes about 20 minutes)

### Step 1 — Create a GitHub account
1. Go to **github.com** and click "Sign up"
2. Choose a username, enter your email, create a password
3. Verify your email address

### Step 2 — Upgrade to GitHub Pro ($4/month)
This is required for private Pages hosting.
1. Go to **github.com/settings/billing**
2. Click "Upgrade to Pro"
3. Enter payment details — $4/month, cancel anytime

### Step 3 — Create a private repository
1. Go to **github.com/new**
2. Repository name: `clehub`
3. Select **Private** (important!)
4. Click "Create repository"

### Step 4 — Upload these files
1. On the new repository page, click "uploading an existing file"
2. Drag the entire `clehub` folder contents into the upload area
3. Scroll down, click "Commit changes"

### Step 5 — Enable GitHub Pages
1. Go to your repository → **Settings** → **Pages** (left sidebar)
2. Under "Source", select **GitHub Actions**
3. GitHub will offer a workflow — click "Configure" on the suggested one
4. Click "Commit changes"

### Step 6 — Visit your site
After about 2 minutes, your site will be live at:
`https://YOUR-USERNAME.github.io/clehub`

Only you can see it (private repository = private Pages).

---

## Updating your CLE data

When you complete a new CLE course, open `src/App.jsx` in GitHub:
1. Go to your repository on github.com
2. Click `src` → `App.jsx`
3. Click the pencil icon (✏️) to edit
4. Find the `INITIAL` array near the top (around line 60)
5. Add a new entry following the same format
6. Click "Commit changes"

Your live site updates automatically within 2 minutes.

---

## Adding real entries (format reference)

```javascript
{
  id: 7,                          // unique number (increment from last)
  date: "2026-04-15",             // YYYY-MM-DD format
  course: "Your Course Name",     // full course title
  provider: "Provider Name",      // who offered it
  hours: 1.5,                     // credit hours (decimals ok)
  participatory: true,            // true = live/webinar, false = self-study/recorded
  state: "both",                  // "both", "california", or "utah"
  caCategory: "ethics",           // CA category (see options below)
  utCategory: "ethics",           // UT category (see options below)
  utApprovalStatus: "approved",   // "approved", "pending", or null
},
```

**CA category options:** `ethics` · `bias` · `competence` · `technology` · `civility` · `general`

**UT category options:** `ethics` · `professionalism` · `general`

---

## California compliance rules (built-in)
- 25 total hours per 3-year cycle (Group N–Z, deadline March 29, 2026)
- At least 12.5 hours must be participatory (live/interactive)
- Mandatory minimums: 4h Ethics · 2h Elimination of Bias · 2h Competence · 1h Technology · 1h Civility

## Utah compliance rules (built-in)
- 12 total hours per year (deadline June 30, 2026; report by July 31)
- At least 6 hours must be verified/live
- Mandatory minimums: 1h Ethics · 1h Professionalism & Civility
- Out-of-state CLEs from non-approved providers need Board approval at mcleutah.org

---

## Questions?
Open Claude and share this file — Claude can help you update entries,
adjust deadlines, or make any changes to the dashboard.
