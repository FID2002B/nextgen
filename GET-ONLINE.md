# Get your site on the internet

Your repo is **https://github.com/bamyers118-svg/nextgen**. Pick one path below.

---

## Option A: GitHub Pages (if your code is already on GitHub)

If you’ve already pushed to GitHub, the site might just need Pages turned on.

1. Open: **https://github.com/bamyers118-svg/nextgen/settings/pages**
2. Under **“Build and deployment”**:
   - **Source:** **Deploy from a branch**
   - **Branch:** **main** → **/ (root)** → **Save**
3. Wait 1–2 minutes.
4. Your site: **https://bamyers118-svg.github.io/nextgen/**

If you get a 404, check the **Actions** tab for a failed “pages build” workflow.

---

## Option B: Netlify Drop (no GitHub, no account at first)

Works even if GitHub has never worked.

1. Go to **https://app.netlify.com/drop**
2. Drag your **entire project folder** (“Bryce practice”) onto the page.
3. Netlify will give you a live URL instantly (e.g. `random-name-123.netlify.app`).
4. Optional: sign up for a free account to claim the site and get a custom name.

No git, no push, no tokens.

---

## Option C: Push to GitHub first (if Option A 404s and you want GitHub Pages)

If the repo is empty or your latest code isn’t there:

1. **GitHub Personal Access Token (required for HTTPS push)**  
   - GitHub → Settings → Developer settings → Personal access tokens → Generate new token (classic).  
   - Enable **repo**. Copy the token and keep it somewhere safe.

2. **Push from your project folder** (PowerShell):
   ```powershell
   cd "c:\Users\bamye\Bryce practice"
   git pull
   git add .
   git commit -m "Update site"
   git push origin main
   ```
   When asked for password, **paste the token** (not your GitHub password).

3. Then do **Option A** (enable Pages) at the link above.

---

## The error you’re likely seeing (Git + GitHub)

If you get:

- **`SEC_E_NO_CREDENTIALS`** or **“No credentials are available”**  
  → Windows isn’t passing your GitHub login to Git. Fix: use a **Personal Access Token** as the password when Git asks (Option C step 1).
- **“Authentication failed”**  
  → Use a Personal Access Token as the password (not your GitHub account password).
- **“Permission denied”**  
  → You must own `bamyers118-svg/nextgen` or have push access.
- **“Repository not found”**  
  → Create the repo at github.com/new named `nextgen`, then run `git push` again.

---

## Netlify usage used up? Use these free options instead

All of these have **free tiers** and don’t require a paid upgrade for a small static site.

### 1. GitHub Pages (best if you already use GitHub)

- **Free:** Yes, no bandwidth limits for public repos.
- **Your site:** https://github.com/bamyers118-svg/nextgen/settings/pages  
  → Turn on **Deploy from a branch** → **main** → **/ (root)** → Save.  
  → Live at **https://bamyers118-svg.github.io/nextgen/**
- Push your latest code (Option C above), then enable Pages. No cost.

### 2. Cloudflare Pages

- **Free:** Yes, unlimited bandwidth for static sites.
- **Drag-and-drop:** https://dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Upload assets**. Drag your project folder.
- Or connect your GitHub repo for automatic deploys on push.
- You get a URL like `your-project.pages.dev`.

### 3. Vercel

- **Free:** Generous hobby tier for personal projects.
- **Deploy:** https://vercel.com → **Add New** → **Project** → import from GitHub (e.g. `nextgen`), or drag-and-drop.
- You get a URL like `your-project.vercel.app`.

### 4. Surge.sh (no account needed for first deploy)

- **Free:** Simple static hosting from the command line.
- **One-time setup:** Install Node.js, then in a terminal: `npx surge "c:\Users\bamye\Bryce practice"`  
  It will prompt for email and give you a live URL (e.g. `random-name.surge.sh`).

**Recommendation:** Use **GitHub Pages** first (Option A + Option C if needed)—you already have the repo and it’s free with no usage caps for public sites.

---

**Fastest way to get a live link without fixing Git:** use **Surge.sh** (Option 4) or **Cloudflare Pages** drag-and-drop (Option 2). No GitHub needed.
