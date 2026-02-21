# Fix: "Site's not there" on GitHub

Two things usually cause this:

1. **GitHub Pages isn’t turned on** for the repo.
2. **index.html isn’t at the root** of the repo (e.g. it’s inside a "practice" or "Bryce practice" folder).

---

## Step 1: Check your repo structure on GitHub

1. Open your new repo in the browser (e.g. `https://github.com/BRkm1957/YOUR-REPO-NAME`).
2. Look at the **list of files** on the main page.
   - **Good:** You see `index.html`, `styles.css`, `script.js` in that list (at the top level).
   - **Bad:** You see only a **folder** (e.g. "practice" or "Bryce practice"). Then your website files are inside that folder, and GitHub Pages won’t use them when set to “root”.

**If you see a folder and no index.html at the top level:**

- GitHub Pages with “Deploy from a branch” → “/ (root)” only serves from the repo root. It does **not** serve from a subfolder like `practice/`.
- You need the **files at the root** of the repo. Two ways:

  **Option A – Move files to root (easiest on GitHub):**

  1. Open the folder (e.g. "practice") in the repo.
  2. Open each file (`index.html`, `styles.css`, `script.js`).
  3. Click the **three dots (⋯)** → **Move** (or “Edit” then change path).
  4. Move each file to the **root** (delete the path so the box is empty or just “/”).
  5. Commit the move. Repeat for all three files (and any other assets).

  **Option B – Push again from your PC with root structure:**

  1. On your PC, open the folder that **contains** `index.html` (your “Bryce practice” folder).
  2. In that folder, run Git and push to the **same** repo so that `index.html`, `styles.css`, `script.js` are in the **root** of the repo (no extra parent folder). If you need steps for this, say what you see in the repo and we can do a “push from PC” guide.

---

## Step 2: Turn on GitHub Pages

1. In your repo, go to **Settings** (tab at the top).
2. In the left sidebar, click **Pages**.
3. Under **“Build and deployment”**:
   - **Source:** select **“Deploy from a branch”**.
   - **Branch:** choose **main** (or **master** if that’s what you use).
   - **Folder:** choose **“/ (root)”**.
   - Click **Save**.
4. Wait **1–3 minutes**. GitHub will build and deploy.
5. Your site will be at:
   - **https://BRkm1957.github.io/YOUR-REPO-NAME/**
   (Replace `YOUR-REPO-NAME` with the real repo name, e.g. `portfolio` or `practice`.)

If you use a branch named **master** instead of **main**, pick **master** in the Branch dropdown.

---

## Step 3: If it still doesn’t work

- **404 / “There isn’t a GitHub Pages site here”:**
  - Double-check that `index.html` is at the **root** of the repo (Step 1).
  - Make sure you’re opening the **Pages URL**, not the repo URL (e.g. `https://BRkm1957.github.io/REPO-NAME/`, not `https://github.com/BRkm1957/REPO-NAME`).
- **“Check the Actions tab”:**  
  Go to the **Actions** tab in the repo. If the “pages build and deployment” workflow failed, open it and read the error; that will tell you what’s wrong.

---

## Out of Netlify? Use Cloudflare Pages (free)

1. Go to **https://dash.cloudflare.com** and sign in (or create a free account).
2. In the left menu: **Workers & Pages** → **Create** → **Pages** → **Connect to Git** (or **Upload assets**).
3. **Upload assets:** Choose “Upload assets”, then drag your **entire project folder** (the one that contains `index.html` at the top level). You’ll get a URL like `something.pages.dev`.
4. **Or Connect to Git:** Connect your GitHub account, select the repo, set **Build** to “None” (static site), **Output directory** to `/` (root). Deploy. You’ll get a URL like `your-project.pages.dev`.

No usage limit like Netlify’s; free for static sites.
