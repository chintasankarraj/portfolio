# Creative Engineer Portfolio

A zero-dependency, responsive portfolio website built with modern HTML5, CSS3 custom properties, and vanilla JavaScript.

## Features

- **Obsidian Dark & Warm Alabaster Light Themes** with `localStorage` persistence
- **Live Accent Tuner** (`amber`, `cyan`, `emerald`, `coral`) updating CSS custom properties in real time
- **Interactive Ambient Canvas** constellation field (automatically disabled when `prefers-reduced-motion: reduce` is active)
- **Command Palette (`Ctrl+K` / `Cmd+K`)** for keyboard-first navigation, theme/accent switching, and project lookup
- **Filterable Selected Work + Case Study Modal** with Challenge / Solution / Impact breakdown
- **Cursor Spotlight Cards** and scroll-reveal animations

## Quick Personalization

Edit `js/data.js` (`window.PORTFOLIO_DATA`) to update:
- `profile` (name, monogram, role, email, bio, timezone, metrics)
- `projects` (case studies, tags, links, SVG visuals)
- `experience` (timeline roles & highlights)
- `socials` (GitHub, LinkedIn, X, etc.)

## Local Preview

Serve the folder with any static server:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.
