# Priyanka Mondal — Personal Portfolio

A clean, modern, and fully responsive personal portfolio website built for **Priyanka Mondal** (B.Tech CSE, Kalinga Institute of Industrial Technology, Bhubaneswar).

Designed with a calm, editorial aesthetic using **deep navy (`#152238`)**, **warm off-white (`#FAF9F7`)**, **muted blue (`#355C8A`)**, crisp hairline borders, and a `Lora` + `Inter` + `JetBrains Mono` typography pairing.

## Features

- **Responsive Across All Devices** — Optimized for small Android phones (`320px+`), iPhones, iPads/tablets, laptops, and desktops, with safe-area support, `44px+` touch targets, `dvh` modal sizing, and `16px` mobile inputs to prevent iOS Safari auto-zoom.
- **Sticky Navigation** — Active-section scroll tracking via `IntersectionObserver`, smooth scrolling, and an accessible auto-closing mobile drawer.
- **Hero Section** — Letter-by-letter animated `Priyanka Mondal` heading (respects `prefers-reduced-motion` with zero layout shift), circular gradient-framed portrait, resume download button, and brand-tinted **LinkedIn**, **GitHub**, and **Gmail** pill links.
- **About Me** — Sticky deep-navy profile snapshot card alongside a pull-lead story and three engineering approach pillars.
- **Education** — Timeline showcase covering **B.Tech in Computer Science and Engineering** at **KIIT University** (`2022–2026`, `4 years`, `CGPA: 7.4 / 10` with the official KIIT logo), **Intermediate – Class 12th (Science)** at **Pioneer Girls College** (`2020`, `JESSORE`, `96%`), and **Matriculation – Class 10th** at **KAZDIA Government School** (`2018`, `JESSORE`, `95%`).
- **Technical Skills** — Unified 5-row specification table featuring authentic muted brand icons across **Programming Languages**, **Frontend**, **Backend**, **Database Management**, and **Other Technical Skills** (`16 skills`, zero fake percentage bars).
- **Certifications** — Three verified credentials with crisp page-1 previews, an accessible lightbox modal, direct **Open PDF** links, and official **Verify** URLs:
  - **Python 101 for Data Science** (`PY0101EN`) — Cognitive Class · IBM *(August 12, 2025)*
  - **Introduction to Cybersecurity** — Cisco Networking Academy *(July 19, 2025)*
  - **Data Analysis with Python** (`DA0101EN`) — Cognitive Class · IBM *(August 14, 2025)*
- **Projects Spotlight** — Featured alternating case-study cards with interactive system-architecture / ML pipeline layer cards:
  - **KIITGO – Smart Bus Service Management System** (`KiitGo-Transport-System`) — Full Stack (`React 19`, `React Router 7`, `Node.js`, `Express.js 5`, `MongoDB Atlas`, `Mongoose`, `bcryptjs`, `Vercel`)
  - **RetainX – Employee Retention Prediction System** *(March 2025)* — Machine Learning (`Python`, `Scikit-learn`, `Pandas`, `SMOTE`, `Matplotlib`, `Seaborn`)
- **Contact & Footer** — Direct channels card (copyable email, Gmail compose link, LinkedIn, GitHub, location) paired with a validated contact form powered by **FormSubmit** (with anti-spam honeypot) and a one-click **`Compose in Gmail`** button that carries over the drafted message.

## Tech Stack

- **Frontend:** React 19, JavaScript (ES6+), HTML5, CSS3
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons & Motion:** Lucide React, Framer Motion
- **Build & Lint:** Vite 8, Oxlint
- **Contact Delivery:** FormSubmit AJAX + Gmail Web Compose

## Getting Started

```bash
# Install dependencies
npm install

# Start the local dev server
npm run dev

# Run linter
npm run lint

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   └── resume/
│       └── Priyanka_Mondal_Resume.pdf
├── src/
│   ├── assets/
│   │   ├── certificates/
│   │   │   ├── Cybersecurity.pdf
│   │   │   ├── cybersecurity-preview.png
│   │   │   ├── Data Analysis.pdf
│   │   │   ├── data-analysis-preview.png
│   │   │   ├── Python.pdf
│   │   │   └── python-preview.png
│   │   └── images/
│   │       ├── KIIT-logo.png
│   │       ├── KIITGO_logo.png
│   │       └── profile.jpg.jpeg
│   ├── components/
│   │   ├── CertificateModal.jsx
│   │   ├── CertificationCard.jsx
│   │   ├── EducationCard.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ResumeLink.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── SkillItem.jsx
│   │   └── SocialIcons.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── sections/
│   │   ├── About.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## Customization Guide

All personal details, links, education info, skills, certifications, and project data are centralized in:

- [`src/data/portfolioData.js`](src/data/portfolioData.js)

### Items You Can Still Update Anytime

1. **LinkedIn Profile URL:** Replace `linkedinUrl` and `linkedinLabel` in `src/data/portfolioData.js`.
2. **KIITGO Links:** Add `githubUrl` and `liveUrl` inside `PROJECTS_DATA` to automatically reveal **`Source Code`** and **`Live Preview`** buttons.
3. **Final Resume PDF:** Replace `public/resume/Priyanka_Mondal_Resume.pdf` with your finalized resume PDF (keeping the same filename or updating `resumePath` and `resumeFilename` in `src/data/portfolioData.js`).
4. **Contact Form Activation (One-Time):** Submit one test message through **`Send Message`**, open the email from **FormSubmit** in `ms.priyankamondal66@gmail.com`, and click **`Activate Form`**. All future messages will arrive directly in your inbox.

## License

This repository is a personal portfolio created for **Priyanka Mondal**.
