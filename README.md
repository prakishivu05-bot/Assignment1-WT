# Prakhyath S — Web Technology Assignment (Resume & Portfolio)

A responsive, interactive Resume and Portfolio website built with **HTML5**, **CSS3**, **JavaScript**, and **jQuery**, containerized with **Nginx Alpine** and automated with **GitHub Actions CI/CD** to publish to **GitHub Container Registry (GHCR)**.

## Features

- **Multi-page structure**: Home (`index.html`), Resume (`resume.html`), Biodata (`biodata.html`), and Projects (`projects.html`).
- **Original Resume PDF**: Direct **Download Resume** and **View PDF** actions serving `Prakhyath_S_IBM_Resume.pdf`.
- **Interactive UI (jQuery + CSS3)**:
  - Smooth page-load and scroll-reveal animations (`IntersectionObserver`, respects `prefers-reduced-motion`).
  - Top scroll progress bar and back-to-top button.
  - Project category filter (`All`, `AI / ML`, `Full Stack`, `Mobile`).
  - Lightweight mouse-following ambient glow and card spotlight effects.
  - Responsive mobile navigation drawer and print-ready resume layout (`@media print`).
- **Verified External Links**: Direct links to project GitHub repositories, LinkedIn, GitHub profile, and `mailto:` contact.

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript, jQuery 3.7.1 (CDN), Google Fonts (`Inter`, `JetBrains Mono`)
- **Container / Web Server**: Docker (`nginx:1.27-alpine`) serving static assets on port `80`
- **CI/CD & Registry**: GitHub Actions + Docker Buildx + GitHub Container Registry (`ghcr.io`)

## GitHub Container Registry (GHCR)

- **Image Name**: `ghcr.io/prakishivu05-bot/assignment1-wt`

### Pull the Image
```bash
docker pull ghcr.io/prakishivu05-bot/assignment1-wt:latest
```

### Run the Container from GHCR
```bash
docker run -d -p 3030:80 --name assignment1-wt ghcr.io/prakishivu05-bot/assignment1-wt:latest
```
Then open `http://localhost:3030` (or `http://localhost:3030/resume.html`) in your browser.

## How the GitHub Actions Workflow Operates

The workflow at `.github/workflows/docker-publish.yml` runs on:
- Pushes to `main`
- Version tags matching `v*.*.*` (e.g., `v1.0.0`)
- Pull requests targeting `main` (build and test only; no image is published)

Pipeline stages:
1. **Checkout & Buildx**: Checks out the repository and sets up Docker Buildx.
2. **Metadata**: Generates `latest` (on `main`), semver/ref tags (on Git version tags), and `sha-<commit>` tags.
3. **Build & Test**: Builds the image from `Dockerfile`, starts a test container on port `8080`, verifies the container stays running, checks `HTTP 200` on all pages/assets (including `Prakhyath_S_IBM_Resume.pdf`), verifies page content, and cleans up the test container.
4. **Publish to GHCR**: Only on non-PR runs and only if all tests pass, authenticates using `secrets.GITHUB_TOKEN` (`packages: write`) and pushes the tagged image to `ghcr.io/prakishivu05-bot/assignment1-wt`.

## Run Locally with Docker

### Using Docker Compose
```bash
docker compose up --build
```
Open `http://localhost:3030` (or `http://localhost:3030/resume.html`) in your browser.

To stop the container:
```bash
docker compose down
```

### Using Docker CLI
```bash
docker build -t resume-portfolio .
docker run -d -p 3030:80 --name resume-portfolio resume-portfolio
```

## Run Locally without Docker

```bash
python -m http.server 3030
```
Open `http://localhost:3030/resume.html`.
