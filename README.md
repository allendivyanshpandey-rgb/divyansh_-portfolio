# Divyansh — Personal Portfolio Website

A multi-page personal portfolio built with plain **HTML5**, **CSS3**, and **vanilla JavaScript** using a subtle **"Frosted Blue"** glassmorphism aesthetic. No frameworks, bundlers, or external JS libraries are required.

## Folder Structure

```text
divyansh_portfolio/
├── index.html              # Landing page (hero, rotating roles, stats, featured projects, CTA)
├── about.html              # Bio, photo, grouped skill chips, interests, learning focus
├── education.html          # Academic timeline + entrance exam notes
├── experience.html         # Experience timeline with impact bullets & tech chips
├── projects.html         # Filterable project catalog (All / AI / Web / Tools)
├── achievements.html     # Recognition, scholarships, and competition cards
├── certifications.html   # Verified certifications grid with external links
├── contact.html          # Direct details + validated Formspree contact form
├── README.md
├── css/
│   ├── base.css            # Design tokens (:root), reset, background orbs, grid, utilities
│   ├── components.css      # Glass card, buttons, chips, navbar, timeline, footer, reveal motion
│   └── pages.css           # Page-specific layouts (hero, about, filter bar, contact form)
├── js/
│   ├── nav.js              # Active link highlight, scroll navbar state, accessible mobile menu
│   ├── animations.js       # Scroll reveal (IntersectionObserver), count-up stats, typing roles
│   ├── main.js             # Footer year, back-to-top button, project filter, smooth anchors
│   └── form.js             # Client-side form validation, Formspree fetch, mailto fallback
└── assets/
    ├── icons/
    │   └── favicon.svg
    ├── images/
    │   └── profile-placeholder.svg
    └── resume/
        └── Divyansh_Resume.pdf
```

## Local Setup & Preview

Because all shared header/footer markup and scripts work without a build step, you can preview the site either:

1. **Directly in a browser**: double-click `index.html` to open it via `file://`.
2. **With a local static server** (recommended for testing `fetch` and relative paths):

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## How to Edit Content

All placeholder details are marked with `<!-- EDIT: ... -->` comments across the HTML files.

1. **Personal details & links**: Search for `<!-- EDIT:` in all `.html` files to update your full name, college/school names, grades, social URLs, project links, certifications, and achievements.
2. **Profile photo**: Put your photo (WebP or JPEG/PNG) in `assets/images/` and update the `src` and `alt` attributes in `index.html` and `about.html`.
3. **Resume PDF**: Replace `assets/resume/Divyansh_Resume.pdf` with your actual resume file (keep the same filename or update the download links in `index.html` and `about.html`).
4. **Contact form (Formspree)**:
   - Create a free form at [Formspree](https://formspree.io/).
   - In `contact.html`, replace `YOUR_ID` inside `action="https://formspree.io/f/YOUR_ID"` with your Formspree form ID.
   - Update `data-fallback-email="divyansh@example.com"` and the `mailto:` links with your real email address.

## How to Change Colors & Fonts

- **Colors**: Edit the CSS custom properties in `:root` at the top of `css/base.css` (`--bg-start`, `--bg-end`, `--primary`, `--primary-dark`, `--accent`, `--text`, `--text-muted`, `--glass-bg`).
- **Fonts**: Update the Google Fonts `<link>` in each `.html` `<head>` and update `--font-heading` / `--font-body` in `css/base.css`.

## Deployment

### GitHub Pages
1. Push this repository to GitHub.
2. Open **Settings → Pages**.
3. Set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, then save.

### Netlify or Cloudflare Pages
1. Connect your GitHub repository in Netlify or Cloudflare Pages.
2. Leave the **Build command** empty and set the **Publish / Output directory** to `/` (root).
3. Deploy — HTTPS is enabled automatically.
