# PSP Project Page

This is the source for the project page of **"Inference-Time Scaling of Diffusion Models via Progressive Seed Pruning" (PSP)**, intended to be deployed via GitHub Pages (e.g. at `https://<user-or-org>.github.io/psp/`, or a custom domain such as `vision.caltech.edu/psp/`).

It is built on top of the [Academic Project Page Template](https://github.com/eliahuhorwitz/Academic-project-page-template) (Bulma CSS + a small amount of vanilla JS), following the same structure used for the [ActionDiff project page](https://www.vision.caltech.edu/actiondiff/).

## Structure

```
psp/
├── index.html              # Main page (single file, all sections)
├── static/
│   ├── css/                # Vendored Bulma / FontAwesome / template CSS
│   ├── js/                 # Vendored Bulma JS + psp.js (tab switcher)
│   └── images/             # Figures used on the page (JPEG for photo-heavy
│                            # figures, PNG for plots/charts)
└── README.md
```

## Editing content

All page content (title, authors, links, abstract, tables, figure captions) lives directly in `index.html`. Results tables are written as native HTML `<table>` elements (not screenshots) for accessibility and responsiveness. Math is rendered client-side via MathJax; tabbed figure groups (denoising trajectory / generation examples per backbone) are toggled by `static/js/psp.js`.

## Updating links

Before publishing, update the placeholder links in the hero section of `index.html`:
- **Paper** (`#`) &rarr; link to the camera-ready / arXiv PDF.
- **arXiv** (`#`) &rarr; link to the arXiv abstract page.
- **Code** already points to `https://github.com/rogerioagjr/psp`.

## Deploying to GitHub Pages

1. Push this folder's contents as the root of a repository (e.g. `psp`).
2. In the repo settings, enable GitHub Pages from the `main` branch, root directory.
3. If using a custom domain, add a `CNAME` file with the domain name at the repo root.

## Regenerating figures

The images in `static/images/` were exported from `paper_figures/figures/` in the main repo, then resized/compressed for web delivery (max ~2000-2200px wide, JPEG quality ~88 for photo grids, PNG for plots) to keep total page weight small. If the underlying figures change, re-export and re-compress before copying them here.
