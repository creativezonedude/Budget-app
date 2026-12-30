# @creativezonedude BUDGET APP

Travel budget dashboard: tabs (Personal / Company / your own tabs), amount received,
3 conversion cards (received -> convert -> always PKR), expenses with categories,
money received (+) / given (-), Summary of all tabs, journey save, all currencies,
language selector, and XLS summary download.

## Make it live on GitHub Pages (no coding needed)

1. Unzip `creativezonedude-budget-app.zip` on your computer.
2. Go to github.com -> **New repository**. Name it e.g. `creativezonedude-budget-app`. Keep it **Public**. Do not add README/.gitignore there. Click **Create repository**.
3. On the empty repo page click **uploading an existing file**.
4. Open the unzipped folder, select **everything inside it** (including the `.github` folder - if you cannot see it, enable "show hidden files"), and drag it into GitHub. Wait for upload, then click **Commit changes**.
   - Important: upload the files/folders inside the unzipped folder, not the zip file itself, and not one extra outer folder.
5. In the repo go to **Settings -> Pages**. Under "Build and deployment", set **Source: GitHub Actions**.
6. Go to the **Actions** tab. The "Deploy to GitHub Pages" workflow runs automatically. Wait for the green tick (2-4 minutes). If it did not start, open the workflow and click **Run workflow**.
7. Your live link will be: `https://YOUR-GITHUB-USERNAME.github.io/creativezonedude-budget-app/`
   (also shown in Settings -> Pages after deployment).

Every time you upload changed files to the `main` branch, GitHub rebuilds and updates the live app automatically.

## Important: where data saves

GitHub Pages is static hosting - it has no backend database.
This version saves all entries in the **browser localStorage of the device** where the app is opened.

- Data stays after closing/reopening on the same phone/computer browser.
- Data does **not** sync between phone and computer, and each visitor sees their own empty app.
- Clearing browser site data deletes the entries. Download XLS summaries as backup.
- Bill photo attachment is not included; Bill / Receipt No. and Proof Note are text fields.

For shared/synced data across devices, a real backend (e.g. Supabase/Firebase) would need to be connected later.

## Run on your computer (optional)

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
