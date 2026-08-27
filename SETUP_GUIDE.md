# Instagram Reel Bot - GitHub Actions Automation Setup

A fully automated daily Instagram Reel generator using Claude + Higgsfield + Kling.

## What It Does

**Every day at 8 AM UTC:**
1. ✅ Generates 5 unique prompts (one per niche) via Claude
2. ✅ Creates 5 cinematic images via Higgsfield (unlimited mode)
3. ✅ Animates each with Kling 2.5 Turbo (unlimited mode)
4. ✅ Commits images/quotes to GitHub
5. ✅ Ready for Instagram scheduling

**Niches (auto-rotating daily):**
- Mindful Moments (contemplative, night sky)
- Hustle & Ambition (sunrise, energy)
- Adventure & Travel (landscapes, wanderlust)
- Growth Mindset (upward, transformation)
- Resilience & Grit (overcoming, strength)

**30-day output:** 150 finished 9:16 MP4 videos (5 videos × 30 days)

---

## Prerequisites

1. **GitHub Account** (free tier works)
2. **Higgsfield Account** with API key (free trial includes unlimited generations)
3. **Kling AI Account** with API key (free trial includes unlimited animations)
4. **Anthropic API Key** for Claude (not required if using Higgsfield's built-in prompt generation)

---

## Step 1: Clone/Create Your GitHub Repo

```bash
mkdir insta-reel-bot
cd insta-reel-bot
git init
git remote add origin https://github.com/YOUR-USERNAME/insta-reel-bot.git
```

---

## Step 2: Add the Automation Files

Copy these files to your repo root:

```
.github/workflows/
  └── daily-reel-generator.yml
scripts/
  └── generate-daily-reels.js
  └── animate-reels-kling.js
package.json
.env.example
.gitignore
```

---

## Step 3: Set Up GitHub Secrets

Go to your GitHub repo → **Settings → Secrets and variables → Actions**

Add these secrets:

| Secret | Value | Where to get it |
|--------|-------|-----------------|
| `HIGGSFIELD_API_KEY` | Your Higgsfield API key | [Higgsfield Dashboard](https://app.higgsfield.ai/settings/api) |
| `KLING_API_KEY` | Your Kling AI API key | [Kling Console](https://console.klingai.com) |
| `ANTHROPIC_API_KEY` | Your Anthropic API key | [Anthropic Console](https://console.anthropic.com) (optional) |

---

## Step 4: Create package.json

```json
{
  "name": "insta-reel-bot",
  "version": "1.0.0",
  "description": "Daily Instagram Reel Generator",
  "main": "scripts/generate-daily-reels.js",
  "scripts": {
    "generate": "node scripts/generate-daily-reels.js",
    "animate": "node scripts/animate-reels-kling.js",
    "both": "npm run generate && npm run animate"
  },
  "dependencies": {
    "axios": "^1.6.2",
    "dotenv": "^16.3.1"
  },
  "engines": {
    "node": "20.x"
  }
}
```

---

## Step 5: Create .gitignore

```
node_modules/
.env
.env.local
.DS_Store
reels/
*.log
*.mp4
*.jpg
```

---

## Step 6: Push to GitHub

```bash
git add .
git commit -m "Initial commit: Instagram Reel Bot automation"
git branch -M main
git push -u origin main
```

---

## Step 7: Verify GitHub Actions

1. Go to **Actions** tab in your GitHub repo
2. Click on **"Daily Instagram Reel Generator"**
3. Trigger manually: **"Run workflow"** → **"Run workflow"**

Watch the logs. It should:
- Generate 5 quotes ✓
- Call Higgsfield API (unlimited mode) ✓
- Download 5 images ✓
- Animate with Kling (unlimited mode) ✓
- Commit to repo ✓

---

## Step 8: Manual Testing (Optional)

Run locally before committing to GitHub:

```bash
npm install
export HIGGSFIELD_API_KEY="your-key"
export KLING_API_KEY="your-key"
export ANTHROPIC_API_KEY="your-key"

npm run generate    # Generate 5 images
npm run animate     # Animate with Kling
npm run both        # Do both in sequence
```

---

## Daily Workflow After Setup

**Automated:**
- 8 AM UTC: Bot generates 5 images + 5 animations
- Images + quotes auto-commit to GitHub

**Manual (15 min):**
1. Clone latest repo
2. Open `reels/` folder
3. Add quotes to images in Filmora (copy from `-quote.txt` files)
4. Export final MP4s
5. Schedule to Instagram (buffer 5 posts)

---

## File Structure After First Run

```
insta-reel-bot/
├── .github/
│   └── workflows/
│       └── daily-reel-generator.yml
├── scripts/
│   ├── generate-daily-reels.js
│   └── animate-reels-kling.js
├── reels/
│   ├── mindful/
│   │   ├── 2024-01-15-abc123.jpg
│   │   ├── 2024-01-15-abc123-quote.txt
│   │   └── 2024-01-15-abc123.mp4
│   ├── hustle/
│   ├── adventure/
│   ├── growth/
│   ├── resilience/
│   ├── generation-log-2024-01-15.json
│   └── kling-animation-log-2024-01-15.json
├── package.json
└── .gitignore
```

---

## Customization

### Change Schedule Time

Edit `.github/workflows/daily-reel-generator.yml`:

```yaml
schedule:
  - cron: '0 8 * * *'  # 8 AM UTC
  # Examples:
  # - cron: '0 6 * * *'  # 6 AM UTC
  # - cron: '30 14 * * *'  # 2:30 PM UTC
  # TZ is always UTC. Use https://crontab.guru to convert your timezone.
```

### Change Motion Styles

Edit `scripts/animate-reels-kling.js`, update `motionTemplates`:

```javascript
const motionTemplates = [
  { name: 'slow-pan-left', prompt: 'Your custom motion...' },
  { name: 'custom-motion', prompt: 'New motion direction' }
];
```

### Adjust Niche Styles

Edit `scripts/generate-daily-reels.js`, update `niches` array:

```javascript
const niches = [
  {
    name: 'mindful',
    title: 'Mindful Moments',
    style: 'Your custom visual style description...'
  }
];
```

### Change Quote Themes

Edit the `quotePrompts` object in `scripts/generate-daily-reels.js` to customize quote themes per niche.

---

## Troubleshooting

### Images not generating?
- Check Higgsfield API key is set in GitHub Secrets
- Verify Higgsfield has free trial active
- Check logs in GitHub Actions tab

### Kling animation fails?
- Confirm Kling API key is in GitHub Secrets
- Make sure images are being generated first (check repo for `reels/` folder)
- Verify Kling free trial is active

### GitHub Actions workflow not running?
- Confirm workflow file is in `.github/workflows/`
- Check branch is `main`
- Manually trigger: **Actions → Daily Reel Generator → Run workflow**

### Videos not saving to GitHub?
- Ensure `.gitignore` doesn't block `.mp4` files (our template doesn't)
- Check `git push` didn't fail in logs

---

## Next Steps

1. **First run:** Manually trigger workflow, verify images + videos generate
2. **Week 1:** Download videos, add Filmora text overlays, schedule to Instagram
3. **Week 2+:** Automate Filmora text layer and Instagram scheduling (Zapier integration coming)

---

## API Usage & Costs

**Free tier coverage:**
- Higgsfield: 30 images/month on free trial (unlimited during trial window) ✅
- Kling: 30 videos/month on free trial (unlimited during trial) ✅
- Anthropic Claude: Use free credits or API key ✅

**After free trial:**
- Higgsfield: ~$0.05/image
- Kling: ~$0.15/video
- **Total per day:** ~$2 (30 × $0.05 + 30 × $0.15 = $6/day)

Upgrade to paid plans as needed.

---

## Support

- Higgsfield Docs: https://docs.higgsfield.ai
- Kling API: https://docs.klingai.com
- Claude API: https://docs.anthropic.com

---

**Happy generating! 🎬**
