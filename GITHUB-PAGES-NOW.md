# Put Your Site Online with GitHub Pages (No Netlify)

Follow these steps to push your portfolio to GitHub and get a live link.

---

## Step 1: Create a repo on GitHub (if you don’t have one)

1. Go to **https://github.com/new**
2. Sign in (use the account you want the site under, e.g. **FID2002B**).
3. **Repository name:** e.g. `nextgen` or `portfolio`.
4. Choose **Public**.
5. Do **not** check “Add a README” (you already have files).
6. Click **Create repository**.

---

## Step 2: Connect your folder to GitHub

Your folder is already a git repo. You only need to point it at the right GitHub repo.

**If you just created a new repo** (e.g. `https://github.com/FID2002B/nextgen`):

1. Open PowerShell in your project folder:
   ```powershell
   cd "c:\Users\bamye\Bryce practice"
   ```
2. Set the remote to **your** repo (replace `FID2002B` and `nextgen` if different):
   ```powershell
   git remote set-url origin https://github.com/FID2002B/nextgen.git
   ```
3. Check it:
   ```powershell
   git remote -v
   ```

**If you’re using an existing repo** (e.g. bamyers118-svg/nextgen), skip the `git remote set-url` step and keep the current `origin`.

---

## Step 3: Push your code (fix Windows “no credentials” error)

Git on Windows often fails with “no credentials” when pushing over HTTPS. Use a **Personal Access Token** as your password.

### 3a. Create a token

1. GitHub → **Settings** (your profile, top right).
2. Left sidebar → **Developer settings** → **Personal access tokens** → **Tokens (classic)**.
3. **Generate new token (classic)**.
4. Name it (e.g. “Pages push”), set expiration (e.g. 90 days).
5. Check the **repo** scope.
6. **Generate token** and **copy it** (you won’t see it again).

### 3b. Push

In PowerShell, in your project folder:

```powershell
cd "c:\Users\bamye\Bryce practice"
git add .
git status
git commit -m "Portfolio ready for GitHub Pages"
git push origin main
```

When Git asks for your **password**, paste the **token** (not your GitHub account password).

- If it asks for **username**, use your GitHub username (e.g. `FID2002B`).
- If you get “repository not found” or “denied”, the remote URL or token scope is wrong — double‑check the repo and that the token has **repo** access.

---

## Step 4: Turn on GitHub Pages

1. Open your repo on GitHub (e.g. `https://github.com/FID2002B/nextgen`).
2. Go to **Settings** → **Pages** (left sidebar).
3. Under **Build and deployment**:
   - **Source:** **Deploy from a branch**
   - **Branch:** **main** and **/ (root)** → **Save**.
4. Wait 1–2 minutes.

---

## Step 5: Your live link

Your site will be at:

- **https://FID2002B.github.io/nextgen/**  
  (replace `FID2002B` with your username and `nextgen` with your repo name)

You can share that URL. Updates: change your files, then run:

```powershell
git add .
git commit -m "Update site"
git push origin main
```

Pages will redeploy automatically in about a minute.

---

## Quick checklist

- [ ] Repo created (or existing repo chosen).
- [ ] `git remote -v` points to the right repo.
- [ ] Personal Access Token created (repo scope).
- [ ] `git push origin main` works (use token as password).
- [ ] Settings → Pages → Deploy from branch **main** / **(root)**.
- [ ] Open **https://YOUR_USERNAME.github.io/YOUR_REPO/** to confirm.

If push keeps failing, the token is the fix 99% of the time: use it as the password and leave username as your GitHub username.
