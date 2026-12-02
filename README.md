# Faria | Cybersecurity Student Portfolio (Pastel Edition)

A personal portfolio website built with plain HTML, CSS and JavaScript (no frameworks, no build step).

## Folder structure

```
pastel-faria-portfolio/
├── index.html            All the page content
├── css/
│   ├── style.css         Colours, layout, components (start here to change the look)
│   ├── responsive.css    Tablet and phone layouts
│   └── animations.css    Subtle animations
├── js/
│   ├── main.js           Footer year, copy-email button
│   ├── navigation.js     Mobile menu, active link highlight
│   └── effects.js        Scroll fade-in, typing effect, back-to-top
└── assets/
    ├── images/projects/      Project screenshots (optional)
    ├── images/certificates/  Certificate images (optional)
    ├── icons/
    └── fonts/
```

## Run it on your computer

Open `index.html` in any browser. That is all.

## Common edits

**Change colours:** edit the `:root` block at the top of `css/style.css`. The pastel palette is `--teal`, `--blue`, `--amber`, `--violet`, `--pink` and `--green`. `--violet-ink` and `--brown-ink` are deeper tones used for small text so it stays easy to read.

**Add a project:** in `index.html`, find the Projects section, copy one `<article class="project-card">` block, change the title, language tag and GitHub link, and paste it above the "More projects" card.

**Add a skill:** in the Skills section, copy one `<li>` inside a `<ul class="chips">` and change the text.

**Add a timeline milestone:** copy a `<li class="timeline-item">` in the Learning Journey section. Use `status--done`, `status--progress` or `status--planned` for the badge.

**Add your LinkedIn:** search `index.html` for "LinkedIn". There are two places (Contact and Footer) with comments showing what to paste.

**Add your certificate image:** put the image in `assets/images/certificates/` and uncomment the `<img>` line in the Certifications section.

**Change the typing words in the hero:** edit the `words` list at the top of the typing section in `js/effects.js`.

## Deploy on GitHub Pages (free)

1. Create a new repository on GitHub (for the main site, name it `faria-hub.github.io`).
2. Upload everything inside this folder so `index.html` is at the top level.
3. Go to **Settings > Pages**, choose the `main` branch and the `/ (root)` folder, then save.
4. After a minute your site will be live at `https://faria-hub.github.io`.

All file paths are relative, so it works on GitHub Pages without changes.
