# Music Shelf — clean Android project

This is a complete replacement project, with the web app already in `www/`. The workflow does not copy missing source directories or search arbitrary ZIP files. It builds a debug APK with Capacitor 6 and Java 17 on GitHub Actions. The original CD animation, shelves, Discover, Now Playing, wall and widget preview are retained. Spotify and playback are simulated; no native widget is included.

## Upload to GitHub (recommended: GitHub Desktop)
1. Extract the ZIP into a new folder. Create a NEW GitHub repository, e.g. `music-shelf-clean`, to avoid running old workflows. Do not initialize the remote with a README if using Git command-line.
2. In GitHub Desktop, clone your new repository to a local folder, then copy ALL the extracted files and folders into the clone, including the hidden `.github` folder. Commit and push to `main`. Alternatively use Git command-line below.
3. Open the repository Code tab and verify that `.github/workflows/build-apk.yml`, `package.json`, `capacitor.config.json`, `scripts/check.cjs`, and `www/index.html` are present at the specified paths. Do not upload the ZIP itself.
4. Open Actions -> Music Shelf Clean APK. Select the newest run (not a rerun of an old commit). After it succeeds, download the MusicShelf-APK artifact and extract MusicShelf.apk. Install the APK on an Android phone. This is a debug build; future builds may need uninstall/reinstall if signing keys differ.

## Git command-line alternative
Open Git Bash inside the extracted project folder, create an empty repository on GitHub, and run:

```sh
git init -b main
git add .
git commit -m "Clean Music Shelf Android project"
git remote add origin https://github.com/YOUR-USERNAME/music-shelf-clean.git
git push -u origin main
```

Replace YOUR-USERNAME with your GitHub username. Git must be installed and authenticated. If Git asks for identity, configure your own name and email. No automatic release is configured; download the artifact from Actions instead.

## Local test
Run `npm run check` (Node.js required, no dependencies needed for this check). Open `www/index.html` in a browser, or run a local static server from `www/`. Google Fonts are optional; local fallback fonts are available.

See `TEST-REPORT.txt` for actual validation results and limitations.
