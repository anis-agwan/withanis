# Portfolio Site

A modern, fast, and fully responsive personal portfolio built with **Astro**, **React**, and **Tailwind CSS**. Showcase your projects, experience, and skills with a stunning UI and smooth user experience.

**🌐 Live Demo:** [https://anis-agwan.github.io/withanis](https://anis-agwan.github.io/withanis)

## Features

- ⚡ **Ultra-fast performance** with Astro's static generation
- 🎨 **Beautiful UI** built with Tailwind CSS and React components
- 🌙 **Dark/Light theme toggle** for comfortable viewing
- 📱 **Fully responsive** design for all devices
- 🎯 **Featured projects** section highlighting your best work
- 💼 **Professional experience timeline** from JSON data
- ✨ **Tech ticker** showcasing technology stack
- 📮 **Contact form** for connection
- 🚀 **Optimized for search engines** (SEO-friendly)

## Tech Stack

- **Framework:** Astro
- **Styling:** Tailwind CSS
- **Components:** React + Astro
- **Runtime:** Bun
- **Language:** TypeScript

## 🚀 Project Structure

```
withanis/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Contact.astro    # Contact form
│   │   ├── FeaturedProjects.astro
│   │   ├── Hero.astro       # Landing section
│   │   ├── Navbar.jsx       # Navigation bar
│   │   ├── Jobs.jsx         # Experience timeline
│   │   ├── TechTicker.astro # Technology carousel
│   │   └── ThemeToggle.jsx  # Dark/Light mode toggle
│   ├── content/             # JSON data files
│   │   ├── projects.json    # Project information
│   │   └── jobs.json        # Work experience data
│   ├── layouts/
│   │   └── Layout.astro     # Base page layout
│   ├── pages/
│   │   └── index.astro      # Main homepage
│   └── styles/
│       └── global.css       # Global styles
├── public/                  # Static assets
├── astro.config.mjs         # Astro configuration
├── tailwind.config.mjs      # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 16+ (or use Bun runtime)
- Bun package manager (recommended)

### Installation

```bash
# Install dependencies
bun install
```

### Development

```bash
# Start dev server at localhost:3000
bun dev
```

### Build

```bash
# Build production-ready site
bun build

# Preview production build
bun preview
```

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command            | Action                                     |
| :----------------- | :----------------------------------------- |
| `bun install`      | Installs dependencies                      |
| `bun dev`          | Starts local dev server at `localhost:3000` |
| `bun build`        | Build production site to `./dist/`        |
| `bun preview`      | Preview build locally before deploying     |
| `bun astro ...`    | Run Astro CLI commands                     |

## Customization

### Update Your Content

Edit the JSON files in `src/content/` to add your projects and experience:

- **`projects.json`** - Add your portfolio projects with descriptions, tech stack, and links
- **`jobs.json`** - Add your work experience and job history

### Styling

Customize the theme by editing `tailwind.config.mjs` and `src/styles/global.css`.

## Deployment

Deploy your portfolio with any static hosting service:

- **Vercel** (recommended)
- **Netlify**
- **GitHub Pages**
- **AWS Amplify**

## License

This project is open source and available for personal use.

## Resources

- [Astro Documentation](https://docs.astro.build)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
