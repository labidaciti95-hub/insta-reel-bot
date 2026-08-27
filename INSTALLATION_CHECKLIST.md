# Instagram Reel Bot - Installation Checklist

## ✅ Pre-Setup Verification

- [ ] GitHub account created and ready
- [ ] Higgsfield account with free trial active (or paid plan)
- [ ] Kling AI account with free trial active (or paid plan)
- [ ] Anthropic API key generated (optional, for Claude prompts)
- [ ] Text editor ready (VS Code, Sublime, etc.)

## 📋 Step-by-Step Setup

### Phase 1: GitHub Repository
- [ ] Create new GitHub repo: `insta-reel-bot`
- [ ] Clone repo locally: `git clone https://github.com/YOUR-USERNAME/insta-reel-bot.git`
- [ ] `cd insta-reel-bot`

### Phase 2: File Structure
- [ ] Create `.github/workflows/` directory
- [ ] Create `scripts/` directory
- [ ] Create `reels/` directory (will be auto-created by script, but safe to make it now)

### Phase 3: Copy Files
Copy these files to your repo:

#### Root level:
- [ ] `package.json` (from bundle)
- [ ] `.gitignore` (from bundle)
- [ ] `.env.example` (from bundle, for reference)
- [ ] `SETUP_GUIDE.md` (from bundle)

#### `.github/workflows/`:
- [ ] `daily-reel-generator.yml` (place inside `.github/workflows/`)

#### `scripts/`:
- [ ] `generate-daily-reels.js`
- [ ] `animate-reels-kling.js`

### Phase 4: GitHub Configuration
- [ ] Push all files: `git add . && git commit -m "Initial setup" && git push origin main`
- [ ] Go to repo **Settings → Secrets and variables → Actions**
- [ ] Add `HIGGSFIELD_API_KEY` secret
- [ ] Add `KLING_API_KEY` secret
- [ ] Add `ANTHROPIC_API_KEY` secret (optional)

### Phase 5: Test Run
- [ ] Go to **Actions** tab in GitHub
- [ ] Click **Daily Instagram Reel Generator**
- [ ] Click **Run workflow** → **Run workflow**
- [ ] Watch logs for success ✅

### Phase 6: Verification
- [ ] Check `reels/` folder in repo for generated images
- [ ] Check for `-quote.txt` files alongside images
- [ ] Check for `.mp4` video files (may take 5-10 min)
- [ ] Verify logs are saved in `generation-log-*.json` and `kling-animation-log-*.json`

## 🔧 Local Testing (Optional)

- [ ] Install Node 20+: `node --version` should be v20.x
- [ ] `npm install`
- [ ] Create `.env` file (copy from `.env.example`, fill in API keys)
- [ ] Test image generation: `npm run generate`
- [ ] Test animation: `npm run animate`
- [ ] Test both: `npm run both`

## 📅 Schedule Verification

- [ ] Check workflow file includes: `cron: '0 8 * * *'` (8 AM UTC daily)
- [ ] Adjust cron if needed (use https://crontab.guru)
- [ ] Verify timezone: All times in GitHub Actions are UTC

## 🚀 Final Checks

- [ ] Workflow file exists at `.github/workflows/daily-reel-generator.yml`
- [ ] All three API keys are set in GitHub Secrets
- [ ] Manual trigger ran successfully
- [ ] Generated images visible in `reels/` folder
- [ ] Generated videos visible in `reels/` (may still be processing)
- [ ] Repository is set to public OR has GitHub Actions enabled

## 📱 Next Steps

1. **Day 1-2:** Let it run automatically at 8 AM UTC
2. **Day 2:** Download images and videos from repo
3. **Day 2:** Add Filmora text overlays to videos (copy quotes from `-quote.txt`)
4. **Day 2:** Schedule to Instagram (5 videos staggered throughout day)
5. **Ongoing:** Repeat daily or set up Zapier for automatic Instagram scheduling

## 🆘 Troubleshooting

| Issue | Solution |
|-------|----------|
| Workflow doesn't run | Check `.github/workflows/` path is correct, branch is `main` |
| API key errors | Verify secrets are in GitHub Settings → Secrets and variables → Actions |
| Images not generating | Check Higgsfield trial is active, API key is correct |
| Videos not generating | Check Kling trial is active, images were generated first |
| Git push fails | Ensure branch is `main`, token has write access |

## 📞 Support Resources

- Higgsfield: https://docs.higgsfield.ai
- Kling: https://docs.klingai.com
- GitHub Actions: https://docs.github.com/en/actions
- Claude API: https://docs.anthropic.com

---

**Status:** Ready to generate! ✅
