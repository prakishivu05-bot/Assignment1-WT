# Prakhyath S — Web Technology Assignment (Resume & Portfolio)

A responsive, interactive Resume and Portfolio website built with **HTML5**, **CSS3**, **JavaScript**, and **jQuery**, containerized with **Nginx Alpine** for lightweight local and cloud deployment.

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
