# Permanent Visual Review Publishing Workflow

Use this reusable procedure whenever a new website design stage is completed for **Folkets Hus Edsbyn**, **IP Gymmet**, **Hälsinge Digital**, **Cherry Kitchen**, or any future project.

> **Golden Rules**
> 1. **Never overwrite previous stages.** Always create a new stage folder (for example `stage-5/`, `stage-4-6/`, `v2/`) so earlier and newer designs stay permanently comparable.
> 2. **Screenshots and gallery files only.** Never commit client source code, private client documents, personal contact details not meant for public view, credentials, or `.env` files.
> 3. **Preserve original image quality.** Copy full-resolution PNG screenshots directly without re-compressing or resizing them, and never modify the original files inside the source project.

---

## Step-by-Step Procedure

### 1. Capture Full-Page Screenshots
Capture clean, verified screenshots for every page in the completed stage:
- **Desktop:** `1440 px` wide full-page PNG (e.g. `home-desktop.png`, `about-desktop.png`).
- **Mobile:** `390 px` wide full-page PNG (e.g. `home-mobile.png`, `about-mobile.png`).
- **Optional Tablet:** `960 px` wide PNG if relevant (e.g. `home-tablet.png`).

Use consistent lowercase kebab-case filenames (`<page>-desktop.png`, `<page>-mobile.png`).

### 2. Sync the Local Archive Clone
```powershell
cd "G:\AI-Development\Projects\website-visual-reviews"
git pull origin main
```

### 3. Create the New Stage Folder (Never Overwrite Old Stages)
Create a new stage subfolder inside the target project directory:
```text
projects/<project-slug>/<stage-slug>/
  index.html          # Stage comparison gallery (copy & update from an existing stage)
  README.md           # Stage date, summary of visual changes, and screenshot list
  <page>-desktop.png
  <page>-mobile.png
```
Copy the original screenshots into this folder without modifying the source project's files.

### 4. Update the Stage Gallery, Project Hub & Main Hub
1. **`projects/<project-slug>/<stage-slug>/index.html`:**
   - Update `<title>`, breadcrumbs, stage heading, date, and screenshot count.
   - Add one `.page-block` per website page with desktop and mobile `.shot-card` entries, clear viewport labels, `data-lightbox-src`, and direct `Open PNG ↗` links.
2. **`projects/<project-slug>/<stage-slug>/README.md`:**
   - Document the stage name, date, high-level design changes from the previous stage, and exact filename inventory.
3. **`projects/<project-slug>/index.html`:**
   - Add a new stage card at the top pointing to `./<stage-slug>/index.html` while keeping all earlier stage cards intact below it.
4. **Root `index.html`:**
   - Update the project's stage count, screenshot count, and "Open latest stage" button to point to `./projects/<project-slug>/<stage-slug>/index.html`.

### 5. Pre-Push Safety Audit
Before committing, verify `git status` contains **only** PNG screenshots, gallery HTML/CSS/JS, and stage READMEs:
```powershell
git status
```
Confirm zero source code from client projects, zero private docs, and zero credentials are staged.

### 6. Commit, Push & Verify Live GitHub Pages URLs
```powershell
git add projects/<project-slug>/<stage-slug> projects/<project-slug>/index.html index.html
git commit -m "Add <Project Name> <Stage> visual review screenshots"
git push origin main
```
Wait 30–60 seconds for GitHub Pages to publish, then verify HTTP `200` on:
- Main gallery: `https://alftajohan-sys.github.io/website-visual-reviews/`
- Project hub: `https://alftajohan-sys.github.io/website-visual-reviews/projects/<project-slug>/`
- Stage gallery: `https://alftajohan-sys.github.io/website-visual-reviews/projects/<project-slug>/<stage-slug>/`
- Direct PNG URLs: `https://alftajohan-sys.github.io/website-visual-reviews/projects/<project-slug>/<stage-slug>/<filename>.png`

### 7. Share With Reviewers
Provide:
1. The stage gallery URL (`.../projects/<project-slug>/<stage-slug>/`).
2. Direct raw PNG links for each page (desktop and mobile).
3. A short note explaining what changed compared with the previous preserved stage.
