# Fix 404 — enable GitHub Pages (one-time)

Your repo has the files. The 404 happens because **Pages is not turned on** for this repo.

## Do this once

1. **Open the Pages settings**  
   → **https://github.com/bamyers118-svg/nextgen/settings/pages**

2. Under **“Build and deployment”**:
   - **Source:** choose **“Deploy from a branch”**
   - **Branch:** choose **main** (and **/ (root)** if you see a folder dropdown)
   - Click **Save**

3. Wait 1–2 minutes. GitHub will build and deploy.

4. Your site will be at:  
   **https://bamyers118-svg.github.io/nextgen/**

If it still 404s after a few minutes, check the **Actions** tab in the repo for any failed “pages build and deployment” workflow runs.
