# Deploying `next-app` to Vercel

Quick checklist:

- Push your code to a Git host (GitHub/GitLab/Bitbucket). The repo should include the `next-app` folder.
- In Vercel, when importing the repo set the **Root Directory** to `next-app` if you pushed the entire `finance-blog` repo.
- Add any environment variables in Project Settings → Environment Variables (`FMP_API_KEY` or `FINNHUB_API_KEY`) to enable live market data.

Commands (PowerShell / Windows):

```powershell
cd c:\Users\laksh\Downloads\cinemunch\finance-blog
git init
git add .
git commit -m "Add FinSight Next.js app"
# create repo on GitHub and push, example:
git remote add origin https://github.com/youruser/finsight-demo.git
git push -u origin main

cd next-app
npm install
# Option A: use the included helper (interactive)
./deploy-vercel.ps1

# Option B: use vercel CLI manually
npm i -g vercel
vercel login
vercel --prod
```

After deploy:
- Visit the Vercel URL from the dashboard or the CLI output.
- To update environment variables, open the project in Vercel → Settings → Environment Variables, add `FMP_API_KEY` or `FINNHUB_API_KEY`, and re-deploy.
