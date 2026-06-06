# 🌉 HopeBridge Foundation — NGO Website

A production-ready, visually impressive NGO website built with pure HTML, CSS & JavaScript.

---

## 🌟 Features

- **Animated Hero Section** — Parallax background, floating shapes, particle effects
- **Sticky Glassmorphism Navbar** — Blurs on scroll, mobile hamburger menu, active section tracking
- **Scroll-triggered Animations** — Fade-in, slide-in (left/right/up) via IntersectionObserver
- **Animated Statistics Counters** — Count-up animation on viewport entry
- **Progress Bars** — Animated width transitions for impact metrics
- **Stories Slider** — Auto-playing carousel with dot navigation
- **Gallery with Lightbox** — Grid layout, hover overlays, keyboard navigation
- **Volunteer Form** — Validated multi-field form with success animation
- **FAQ Accordion** — Smooth open/close with icon rotation
- **Contact Form** — With async feedback states
- **Donate Section** — Amount picker with custom input
- **Dark Mode** — Persistent via localStorage
- **Custom Cursor** — Smooth trailing ring cursor (desktop only)
- **Scroll Progress Bar** — Linear gradient indicator
- **Back to Top Button** — Smooth fade in/out
- **Loading Screen** — Animated progress bar on page load
- **Card Tilt Effect** — Subtle 3D tilt on program cards

---

## 🛠️ Technologies Used

| Technology | Purpose |
|-----------|---------|
| HTML5 (Semantic) | Structure & accessibility |
| CSS3 (Variables, Grid, Flexbox, Animations) | Styling & responsive layout |
| Vanilla JavaScript (ES6+) | Interactivity & animations |
| Google Fonts (Fraunces + DM Sans) | Typography |
| Font Awesome 6 | Icons |
| Unsplash | Royalty-free placeholder images |
| IntersectionObserver API | Scroll-triggered effects |

---

## 📁 Project Structure

```
hopebridge-foundation/
│
├── index.html          ← Main HTML file (all sections)
├── style.css           ← Complete stylesheet
├── script.js           ← All JavaScript logic
├── favicon.ico         ← Site favicon
├── README.md           ← This file
│
└── assets/
    ├── images/         ← Add custom images here
    ├── icons/          ← Custom icons
    └── logos/          ← Logo assets
```

---

## 🚀 Deploy to GitHub Pages

### Step 1 — Create a GitHub Repository
```bash
git init
git add .
git commit -m "Initial commit: HopeBridge Foundation website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/hopebridge-foundation.git
git push -u origin main
```

### Step 2 — Enable GitHub Pages
1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under **Source**, select `Deploy from a branch`
4. Choose `main` branch and `/ (root)` folder
5. Click **Save**

### Step 3 — Access Your Site
Your site will be live at:
```
https://YOUR_USERNAME.github.io/hopebridge-foundation/
```

> ⏳ GitHub Pages deployment takes 1–5 minutes after first push.

---

## ✅ Pre-deployment Checklist

- [x] Responsive on Desktop, Laptop, Tablet, Mobile
- [x] All animations work (scroll, counters, particles, cursor)
- [x] Navigation links scroll to correct sections
- [x] Volunteer and Contact forms validate properly
- [x] Dark mode toggles and persists
- [x] Gallery lightbox opens, closes, and navigates
- [x] FAQ accordion opens and closes
- [x] Counter animations trigger on scroll
- [x] Slider auto-plays and responds to controls
- [x] No external dependencies (CDN-based, works offline after first load)
- [x] GitHub Pages compatible (no server-side code)

---

## 🎨 Customization

### Change Organization Name
Search and replace `HopeBridge Foundation` in `index.html`.

### Update Colors
Edit CSS variables in `style.css`:
```css
:root {
  --blue:    #0f3460;   /* Primary */
  --emerald: #10b981;   /* Secondary */
  --purple:  #7c3aed;   /* Accent */
}
```

### Add Real Images
Replace Unsplash URLs in `index.html` with paths to images in `assets/images/`.

### Update Contact Info
Search for `Mumbai` in `index.html` and update the address, phone, and email.

---

## 📄 SEO

The site includes:
- `<meta name="description">` — Page description
- `<meta name="keywords">` — Search keywords
- Open Graph tags for social sharing
- Semantic HTML5 elements (`<nav>`, `<section>`, `<footer>`, etc.)
- Alt text on all images
- ARIA labels on interactive elements

---

## 📝 License

This project is free to use for educational and non-profit purposes.

---

*Built with ❤️ for a better India*
