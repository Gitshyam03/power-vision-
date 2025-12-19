# Modi Ji Web Experiences

A collection of three standalone front-end projects that celebrate meaningful moments and stylistic experimentation. Each project is self-contained and can be opened directly in a browser for quick previews or deployed as static sites.

## Project structure

- `birthday-site/` – An interactive birthday greeting experience featuring a 3D-style gift box reveal, music playback, and confetti animation. The main implementation lives in `index.html` with inline styling and JavaScript, and it references `HAPPY.mp3` for the soundtrack.
- `car/` – A lightweight Flappy Bird-inspired canvas game. The HTML (`index.html`) wires up UI controls, while styling is provided in `style.css`. The game logic is expected in `game.js`, which you can add alongside the existing files.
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

### Birthday site (`birthday-site/`)
- Open `index.html` to experience the animated gift box and glassmorphism-styled greeting card (@birthday-site/index.html#1-738).
- Replace `HAPPY.mp3` with your own track to customize the audio (`<audio>` element in `index.html`).
- Update the displayed name and messages inside the markup to personalize the greeting.

### Flappy-style game (`car/`)
- Launch `index.html` to view the canvas game layout (@car/index.html#1-25).
- Upload custom assets at runtime using the provided file inputs (bird sprite, music, death sound, pipe sprites).
- Implement or update `game.js` with the game loop, controls, and collision logic to complete the experience.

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
