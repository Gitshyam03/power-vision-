# Shyam Web Experiences

A collection of three standalone front-end projects that celebrate meaningful moments and stylistic experimentation. Each project is self-contained and can be opened directly in a browser for quick previews or deployed as static sites.

## Project structure
- `gallery/` – A cinematic image gallery with category filters, search, modal previews, and staged scroll animations. Key files include `index.html`, `styles.css`, `script.js`, and a structured `images/` directory for assets. A `netlify.toml` is included for easy static hosting.

## Getting started

1. Clone or download this repository.
2. Ensure the asset folders contain the images or audio referenced by each project.
3. Serve the project you want to explore using any static file server or open the `index.html` file directly in a browser.

<details>
<summary>Recommended quick-serve options</summary>

- **VS Code Live Server extension** – Right-click the desired `index.html` and choose *Open with Live Server*.
- **Python (3.x) built-in server**
  ```bash
  python -m http.server 8000
  ```
  Then visit `http://localhost:8000/<project-folder>/` in your browser.
- **Node http-server**
  ```bash
  npx http-server . -p 8000
  ```
</details>

## Project-specific notes

### Cinematic gallery (`gallery/`)
- Open `index.html` to browse the curated gallery experience (@gallery/index.html#1-165).
- Configure image metadata and categories in `script.js` (@gallery/script.js#1-324). Ensure the referenced image files exist under `images/`.
- Styling lives in `styles.css`, and deployment settings (if using Netlify) are captured in `netlify.toml`.

## Customization tips

- **Branding & copy** – Adjust headings, quotes, and descriptive text within each `index.html` file to match your narrative.
- **Themes** – Modify color palettes either inline (`birthday-site`) or via CSS variables/classes (`car`, `gallery`).
- **Assets** – Replace images, audio tracks, and fonts to personalize the look and feel.

## Deployment

Because each project is static, you can host them on platforms like Netlify, GitHub Pages, or Vercel. Deploy the specific project folder you want to showcase, or host the repository root and link to each subproject individually.

---

Have fun exploring and adapting these interactive experiences!
