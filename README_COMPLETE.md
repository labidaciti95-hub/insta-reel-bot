# 📱 Instagram Reel Bot - Automated 30-Day Pipeline

**Fully automated daily Instagram Reel generator using Claude + Higgsfield + Kling AI + GitHub Actions.**

Generate **150 professional Instagram Reels** in 30 days without lifting a finger after setup.

---

## 🎯 What You Get

Every single day at **8 AM UTC**, this bot automatically:

1. ✅ **Generates 5 unique quotes** (one per niche) via Claude
2. ✅ **Creates 5 cinematic images** (9:16 format) via Seedream (Higgsfield) with **unlimited mode**
3. ✅ **Animates each to 5-second video** (pan, zoom, rotate, rise, depth) via Kling 2.5 Turbo with **unlimited mode**
4. ✅ **Commits images + quotes** to GitHub repo (organized by niche)
5. ✅ **Saves logs** with generation metadata

**By day 30:** 150 ready-to-post MP4 videos + organized quotes

---

## 📊 30-Day Output

```
150 total videos = 5 videos/day × 30 days
├── Mindful Moments (30)       → Night sky, introspection
├── Hustle & Ambition (30)     → Sunrise, energy, grit
├── Adventure & Travel (30)    → Landscapes, exploration
├── Growth Mindset (30)        → Upward, transformation
└── Resilience & Grit (30)     → Overcoming, strength
```

**Total time invested:** ~15 min/day for Filmora text overlay + Instagram scheduling
**Fully automated:** Image generation, animation, storage

---

## 🚀 Quick Start (5 minutes)

### 1. Create GitHub Repo
```bash
git clone https://github.com/YOUR-USERNAME/insta-reel-bot.git
cd insta-reel-bot
```

### 2. Add Files
Copy all files from this bundle to your repo:
- `.github/workflows/daily-reel-generator.yml`
- `scripts/generate-daily-reels.js`
- `scripts/animate-reels-kling.js`
- `package.json`
- `.gitignore`
- `SETUP_GUIDE.md`

### 3. Push to GitHub
```bash
git add .
git commit -m "Initial setup"
git push origin main
```

### 4. Add GitHub Secrets
Go to **Settings → Secrets and variables → Actions** and add:
- `HIGGSFIELD_API_KEY` → from https://app.higgsfield.ai/settings/api
- `KLING_API_KEY` → from https://console.klingai.com/settings/api
- `ANTHROPIC_API_KEY` → from https://console.anthropic.com/account/keys (optional)

### 5. Test
Go to **Actions → Daily Instagram Reel Generator → Run workflow**

Done! Watch the logs. First run should take 10-15 minutes.

---

## 📁 File Structure

```
insta-reel-bot/
├── .github/
│   └── workflows/
│       └── daily-reel-generator.yml          # GitHub Actions workflow
├── scripts/
│   ├── generate-daily-reels.js               # Generate images + quotes
│   └── animate-reels-kling.js                # Animate with Kling
├── reels/                                     # Generated outputs (auto-created)
│   ├── mindful/
│   ├── hustle/
│   ├── adventure/
│   ├── growth/
│   ├── resilience/
│   ├── generation-log-YYYY-MM-DD.json        # Image generation logs
│   └── kling-animation-log-YYYY-MM-DD.json   # Animation logs
├── package.json                               # Node dependencies
├── .gitignore                                 # Git ignore rules
├── .env.example                               # Environment template
├── SETUP_GUIDE.md                             # Detailed setup guide
├── INSTALLATION_CHECKLIST.md                  # Step-by-step checklist
└── README.md                                  # This file
```

---

## 🎨 The 5 Niches

Each niche has a locked visual style:

| Niche | Visual Style | Mood | Quote Theme |
|-------|-------------|------|-------------|
| **Mindful Moments** | Deep night sky, lone figure, starlight, cosmic | Contemplative | Life perspective, presence, inner peace |
| **Hustle & Ambition** | Golden sunrise, urban rooftop, power pose, energy | Energetic | Grind, persistence, success, discipline |
| **Adventure & Travel** | Vibrant landscapes, explorer, wide vistas | Wanderlust | Journey, discovery, exploration, freedom |
| **Growth Mindset** | Upward motion, transformation, light increasing | Inspirational | Learning, potential, mastery, improvement |
| **Resilience & Grit** | Stormy sky breaking to light, weathered, strong | Powerful | Overcoming, strength, comeback, struggle |

---

## 🎬 How It Works

### Daily Cycle (Automated)

```
8:00 AM UTC
│
├─→ Claude generates 5 niche-specific quote prompts
│
├─→ Higgsfield generates 5 Seedream images
│   (use_unlim: true = unlimited during free trial)
│
├─→ Save images + quotes to GitHub
│
├─→ Kling animates 5 images (5-second 9:16 videos)
│   (use_unlim: true = unlimited during free trial)
│
├─→ Download MP4s to repo
│
└─→ Commit everything, push to main branch
    (ready for Instagram scheduling)
```

### Your Manual Workflow (15 min/day)

```
1. Download today's videos from GitHub repo
2. Open Filmora, add quote text overlay (copy from -quote.txt)
3. Export as MP4
4. Schedule to Instagram (stagger throughout day)
5. Done!
```

---

## 🔧 Customization

### Change Daily Time
Edit `.github/workflows/daily-reel-generator.yml`:
```yaml
schedule:
  - cron: '0 8 * * *'  # Change to your preferred UTC time
```

### Change Motion Styles
Edit `scripts/animate-reels-kling.js`:
```javascript
const motionTemplates = [
  { name: 'slow-pan-left', prompt: 'Slow gentle pan from right to left' },
  { name: 'custom-motion', prompt: 'Your motion direction' }
];
```

### Change Niche Styles
Edit `scripts/generate-daily-reels.js`:
```javascript
const niches = [
  {
    name: 'mindful',
    title: 'Mindful Moments',
    style: 'Your custom visual description...'
  }
];
```

### Customize Quotes
Edit the `quotePrompts` object in `generate-daily-reels.js`:
```javascript
const quotePrompts = {
  mindful: [
    'Your custom quote theme 1',
    'Your custom quote theme 2'
  ]
};
```

---

## 💰 Costs & Free Tier

### During Free Trial (First Month)
- Higgsfield: Unlimited (included in trial)
- Kling: Unlimited (included in trial)
- Anthropic: Free credits (usually $5-$10)
- **Cost: $0**

### After Free Trial
| Service | Cost | Daily | Monthly |
|---------|------|-------|---------|
| Higgsfield (images) | $0.05/img | $1.50 (30 imgs) | $45 |
| Kling (videos) | $0.15/video | $4.50 (30 vids) | $135 |
| Claude API | Variable | ~$0.20 | ~$6 |
| **Total** | - | **~$6/day** | **~$186** |

**Optimization:** Use free tiers where possible. Upgrade to paid plans only when needed.

---

## 🐛 Troubleshooting

### Workflow doesn't trigger
- [ ] Verify branch is `main`
- [ ] Confirm `.github/workflows/daily-reel-generator.yml` exists
- [ ] Manual trigger: **Actions → Run workflow**

### No images generated
- [ ] Check Higgsfield API key in GitHub Secrets
- [ ] Verify Higgsfield free trial is active
- [ ] View workflow logs for error messages

### No videos generated
- [ ] Confirm images were generated first
- [ ] Check Kling API key in GitHub Secrets
- [ ] Verify Kling free trial is active
- [ ] Videos may take 5-10 min per batch

### API key errors
- [ ] Copy-paste exact keys from dashboards (no whitespace)
- [ ] Verify keys in GitHub Secrets → Actions
- [ ] Regenerate keys if unsure

### Git push fails
- [ ] Ensure branch is `main`
- [ ] Check repo has write permissions
- [ ] Verify GitHub token (if needed)

---

## 📚 Full Setup Guide

**See `SETUP_GUIDE.md` for:**
- Detailed step-by-step setup
- Local testing instructions
- Customization options
- Advanced configurations

**See `INSTALLATION_CHECKLIST.md` for:**
- Complete pre-flight checklist
- Verification steps
- Troubleshooting table

---

## 🔑 API Keys Required

1. **Higgsfield API Key**
   - Sign up: https://app.higgsfield.ai
   - Free trial: Unlimited generations
   - Get key: Settings → API → Create new key

2. **Kling AI API Key**
   - Sign up: https://klingai.com
   - Free trial: Unlimited animations
   - Get key: Console → Settings → API keys

3. **Anthropic Claude API Key** (optional)
   - Sign up: https://console.anthropic.com
   - Free tier: $5 monthly free credits
   - Get key: Account → API keys

---

## 📅 Example 30-Day Plan

**Week 1:** Mindful Moments (5 videos)
- Daily quotes about presence and perspective
- Night sky cinematic visuals
- Manual Filmora overlay (5 min/day)

**Week 2:** Hustle & Ambition (5 videos)
- Daily quotes about grind and discipline
- Golden sunrise cinematic visuals
- Manual Filmora overlay (5 min/day)

**Week 3:** Adventure & Travel (5 videos)
- Daily quotes about exploration
- Landscape cinematic visuals
- Manual Filmora overlay (5 min/day)

**Week 4:** Growth Mindset (5 videos)
- Daily quotes about improvement
- Upward transformation visuals
- Manual Filmora overlay (5 min/day)

**Cycle again (Week 5+):** Resilience & Grit
- New quotes, same visual style

**By Day 30:** 150 videos ready to schedule

---

## 🎯 Next Steps After Setup

1. **Verify first run** (check repo for generated files)
2. **Download videos** from `reels/` folder
3. **Add Filmora text** (copy quotes from `-quote.txt`)
4. **Schedule to Instagram** (use Buffer, Later, or native scheduler)
5. **Repeat daily** or set up Zapier for full automation

---

## 📞 Support

- **Higgsfield Docs:** https://docs.higgsfield.ai
- **Kling API:** https://docs.klingai.com
- **Claude API:** https://docs.anthropic.com
- **GitHub Actions:** https://docs.github.com/en/actions

---

## 📜 License

MIT License - Use freely, modify as needed, credit appreciated.

---

## 🎬 Ready to Generate?

Follow the **Quick Start** above, then let the bot handle the rest. Your 30-day content pipeline starts today.

**Questions?** Check `SETUP_GUIDE.md` or `INSTALLATION_CHECKLIST.md`.

**Happy content creation! 🚀**
