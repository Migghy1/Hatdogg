# Miguel Romero — GitHub Portfolio

A responsive personal portfolio built with plain HTML, CSS, and JavaScript. It is designed to be edited and published directly on GitHub without installing VS Code.

## Files

- `index.html` — all page content and section structure
- `style.css` — cream-and-black design, responsive layout, and portrait placeholder
- `script.js` — current year, active navigation, and scroll reveal
- `README.md` — these instructions

## Publish with GitHub Pages

1. Sign in at https://github.com.
2. Create a **Public** repository named exactly `YOUR-USERNAME.github.io`.
3. Open the repository and choose **Add file → Upload files**.
4. Upload `index.html`, `style.css`, and `script.js` (you can also upload this README).
5. Scroll down and select **Commit changes**.
6. Open **Settings → Pages**.
7. Under **Build and deployment**, choose **Deploy from a branch**.
8. Select branch `main` and folder `/ (root)`, then click **Save**.
9. Wait a few minutes, then visit `https://YOUR-USERNAME.github.io`.

If you use a repository with another name, the address will usually be `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## Edit directly on GitHub

1. Open your repository and select the file you want to change.
2. Click the pencil icon (Edit this file).
3. Make your changes.
4. Click **Commit changes**.
5. Refresh your published website after GitHub Pages updates.

## Personalize before publishing

### Add your real profile photo later

The current portrait is a CSS illustration placeholder, so there is no extra image file to upload. To use your own photo:

1. Upload a photo to the repository, for example `profile.jpg`.
2. In `index.html`, find the two `<div class="portrait ...">` blocks.
3. Replace each placeholder block with an image, for example:
   `<img class="profile-photo" src="profile.jpg" alt="Miguel Romero">`
4. Add this to `style.css`:
   `.profile-photo { width: 100%; height: 100%; object-fit: cover; border-radius: 18px; }`
5. Adjust the image placement as needed.

### Update contact links

In `index.html`, search for `your.email@example.com` and replace it with your email address. Replace `https://github.com/` with your GitHub profile URL.

### Add real projects

Each project card is currently sample content. Update the project names and descriptions in the `#projects` section. To link a card to a repository, wrap its project artwork or title in an `<a href="YOUR-REPOSITORY-URL">...</a>` link.

## Notes

- The site uses Google Fonts when an internet connection is available; system fonts remain as a fallback.
- The portfolio is static and does not need a server, database, or build process.
- Never put passwords, private tokens, or other secrets in a public repository.
