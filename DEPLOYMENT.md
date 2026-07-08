# LoopBox Deployment Guide

Use this guide to create your own HTTPS link for the LoopBox website.

## Recommended GitHub Pages setup

1. Create a GitHub account or log in.
2. Create a new public repository named `loopbox`.
3. Upload everything inside this folder, not the ZIP file itself:
   - `index.html`
   - `style.css`
   - `script.js`
   - `assets/`
   - `README.md`
4. Open the repository settings.
5. Go to Pages.
6. Set the source to the `main` branch and root folder.
7. Save.
8. Wait a few minutes.

Your free HTTPS link should look like this:

```text
https://YOUR-GITHUB-USERNAME.github.io/loopbox/
```

## Custom domain option

If you want a shorter address like `loopbox.com` or `loopbox.site`, you must buy that domain first. Then connect it from your hosting provider to GitHub Pages or Netlify.

## Important

Do not upload only `index.html`. The website needs the full folder, especially:

```text
assets/loopbox-bg.mp4
assets/loopbox-logo.png
assets/loopbox-favicon.png
assets/loopbox-poster.jpg
```
