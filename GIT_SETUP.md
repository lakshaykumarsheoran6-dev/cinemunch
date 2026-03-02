# Git push helper — prepare and push `next-app` to GitHub

1) Your GitHub repository URL (used by default below):

	https://github.com/lakshaykumarsheoran6-dev/cinemunch.git

2) From `next-app` you can run these commands (or use the helper `git_push.ps1`):

```bash
cd c:\Users\laksh\Downloads\cinemunch\finance-blog\next-app
# initialize repo if needed
git init
git add .
git commit -m "chore: add FinSight Next.js app"
git branch -M main
git remote add origin https://github.com/lakshaykumarsheoran6-dev/cinemunch.git
git push -u origin main
```

3) Or run the included PowerShell helper `git_push.ps1` which asks for the remote URL and pushes.

Notes:
- If you already have a `.git` folder, the helper will keep the existing history and add/commit new changes.
- If Git prompts for credentials, enter your GitHub username and a personal access token (PAT) with `repo` scope.
- After pushing, import the repository in Vercel and set the project root to `next-app` (if you pushed the whole repo).
