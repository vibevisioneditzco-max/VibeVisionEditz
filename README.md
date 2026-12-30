# VibeVision Editz

The complete website is in `static/site/`.

## Publish with GitHub Pages

Push to `main` and the Pages workflow will publish `static/site/` at the repository's GitHub Pages URL. In the repository settings, open **Pages** and set **Build and deployment** to **GitHub Actions**.

The deployment workflow is at `.github/workflows/pages.yml`.

## Streamlit deployment

This Streamlit wrapper displays the complete multi-page website. The HTML, CSS, JavaScript, images, and four video files live in `static/site/`; the site's own navigation opens Home, Work, Services, Community, Vision Stories, and Work with Us within the same Streamlit app URL.

## Deploy on Streamlit Community Cloud

1. Unzip this project and create a new **public** GitHub repository for it.
2. In Terminal, move into the unzipped `Streamlit-ready-site` folder and run:

   ```sh
   git lfs install
   git init
   git lfs track "*.mp4"
   git add .gitattributes .
   git commit -m "Add VibeVision Editz website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/vibevision-editz.git
   git push -u origin main
   ```

   Replace `YOUR-USERNAME` with your GitHub username. Git LFS is required because each video exceeds GitHub's standard 100 MB file limit.
3. Open [share.streamlit.io](https://share.streamlit.io/) and sign in with GitHub.
4. Choose **Create app**, select the repository and `main` branch, and set the app file to `streamlit_app.py`.
5. Select **Deploy**. Streamlit will provide one public `*.streamlit.app` address for the complete site.

## Editing the site later

- Replace the videos in `static/site/assets/videos/` and keep their filenames (`reel-01.mp4` to `reel-04.mp4`), or update the matching paths in `static/site/work.html`.
- Replace image files under `static/site/assets/` while keeping their filenames, or update the corresponding HTML paths.
- Edit the HTML page files in `static/site/` for website text and links.
- After changing files, commit and push to GitHub. Streamlit Community Cloud redeploys the app.

## Video hosting note

The included four videos total about 535 MB. Streamlit Community Cloud supports Git LFS and serves repository files from `static/`, but its documentation cautions that serving many or large static files can reach resource limits. If the app exceeds those limits or videos load slowly, host the MP4s on a video/CDN service and update the four video paths in `static/site/work.html` to those hosted URLs.

The Work with Us inquiry form uses FormSubmit and the provided Google Calendar link. FormSubmit may require one-time email activation the first time an inquiry is submitted.
