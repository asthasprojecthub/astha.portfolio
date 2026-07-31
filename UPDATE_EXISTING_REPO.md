# Replace the existing GitHub portfolio

The folder is a complete React + Vite project. Keep a backup of the current repository, then replace its application files with the contents of this folder.

## Recommended Git workflow

```bash
git clone https://github.com/asthasprojecthub/astha.portfolio.git
cd astha.portfolio

git checkout -b portfolio-resume-refresh

# Copy every file from astha-portfolio-updated into this folder.
# Do not copy node_modules or dist from any older project.

npm install
npm run build
npm run dev

git add .
git commit -m "Refresh portfolio with resume content and animations"
git push -u origin portfolio-resume-refresh
```

Review the deployed preview, then merge `portfolio-resume-refresh` into `main`.

## Vercel

If the existing GitHub repository is already connected to Vercel, merging into `main` should trigger a new deployment. Otherwise import the repository in Vercel with:

- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`
