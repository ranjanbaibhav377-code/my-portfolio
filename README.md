# WCAG 2.1 AA/AAA Accessible & Semantic HTML5 Portfolio Website

A multi-page personal portfolio website built with modern HTML5 semantic landmarks, WCAG 2.1 AA/AAA accessibility features, responsive CSS variables, and comprehensive SEO meta optimizations designed to score 100 on Lighthouse Accessibility and SEO audits.

---

## 🌟 Key Features

### 1. Semantic HTML5 Architecture & Landmarks
- **HTML5 Landmarks**: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<address>`, `<time>`.
- **Heading Hierarchy**: Enforces a strict 1x `<h1>` per page with clean `<h2>` and `<h3>` nested order.
- **Skip Links**: `<a href="#main-content" class="skip-link">Skip to main content</a>` on every page.

### 2. WCAG Accessibility (100 Lighthouse Target)
- **High-Contrast Design Tokens**: AAA text-to-background contrast (> 7.1:1).
- **Dark/Light Mode**: User preference toggle with `localStorage` and `aria-pressed` state.
- **Visible Focus Rings**: Highly visible `:focus-visible` outlines with high-contrast offsets.
- **Screen Reader Support**: `.visually-hidden` utility for icons and external link badges (`opens in new tab`).
- **Reduced Motion**: Full support for `@media (prefers-reduced-motion: reduce)`.
- **Accessible Contact Form**:
  - Direct `<label for="...">` pairing.
  - Help text and error messages linked via `aria-describedby`.
  - `aria-required="true"` and `aria-invalid="true"` attributes.
  - `role="status"` and `aria-live="polite"` dynamic live feedback region.
  - Automatic focus management for form validation errors.

### 3. SEO Optimization (100 Lighthouse Target)
- Unique `<title>` and `<meta name="description">` tags on all pages.
- Open Graph (`og:*`) & Twitter Card (`twitter:*`) metadata.
- Canonical link declarations (`<link rel="canonical">`).
- JSON-LD Structured Data (`Person` & `WebSite` schema).
- Standard `robots.txt` and `sitemap.xml`.

---

## 🚀 How to Run Locally

You can preview the website locally using any standard static HTTP server.

### Option 1: Python Built-in Server
```bash
cd C:\Users\ranja\.gemini\antigravity\scratch\accessible-portfolio
python -m http.server 8000
```
Then open `http://localhost:8000` in your web browser.

### Option 2: Node.js `http-server` or `npx serve`
```bash
cd C:\Users\ranja\.gemini\antigravity\scratch\accessible-portfolio
npx http-server -p 8000
```
Then open `http://localhost:8000`.

---

## 📁 File Structure

```
accessible-portfolio/
├── index.html               # Home / Bio / Skills / Featured Work
├── about.html               # Experience Timeline / Education / CV Download
├── projects.html            # Detailed Projects & Tech Stack Case Studies
├── contact.html             # Accessible, Tab-Navigable Contact Form
├── assets/
│   ├── css/
│   │   ├── styles.css       # Layouts, CSS Variables, Typography & Cards
│   │   └── accessibility.css# Focus rings, skip link, contrast & screen reader utilities
│   └── js/
│       ├── main.js          # Dark/Light theme switch & ARIA mobile menu drawer
│       └── form-validation.js # Form validation with ARIA live region feedback
├── robots.txt               # SEO Crawling Directives
├── sitemap.xml              # XML Sitemap
└── README.md                # Documentation
```
