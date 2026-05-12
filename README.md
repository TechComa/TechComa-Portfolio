# TechComa.dev — Portfolio Site

Your personal portfolio built with **React + Vite**. Designed to be colorful, bold, and easy to customize.

---

## 🚀 Getting Started

### 1. Install dependencies
Make sure you have [Node.js](https://nodejs.org/) (v18+) installed, then run:

```bash
npm install
```

### 2. Run locally
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for production
```bash
npm run build
```

---

## ✏️ How to Customize

### Update your bio & info
- **`src/components/Hero.jsx`** — Edit your name, tagline, and university name
- **`src/components/About.jsx`** — Edit your bio paragraphs and stats
- **`src/components/Contact.jsx`** — Update your email, GitHub, and LinkedIn URLs

### Add your photo
In `About.jsx`, replace the `<div className={styles.photoPlaceholder}>` block with:
```jsx
<img src="/your-photo.jpg" alt="Julia Johnson" className={styles.photo} />
```
Then drop `your-photo.jpg` into the `/public` folder.

### Add your resume
Drop your resume PDF into the `/public` folder and name it `resume.pdf`.

### Update projects
In `src/components/Projects.jsx`, edit the `projects` array at the top of the file. Each project has:
- `title` — project name
- `description` — 2-3 sentence summary
- `tags` — tech stack used
- `demo` — live URL (or `'#'` if not deployed yet)
- `github` — GitHub repo URL

### Change colors
All colors live in `src/styles/global.css` under `:root`. The main accent colors are:
- `--purple: #b57bee`
- `--cyan: #5ecbf5`
- `--pink: #f97bbd`

---

## 🌐 Deploy to Vercel (Free)

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **"New Project"** → import your repo
4. Vercel auto-detects Vite — just click **Deploy**
5. Go to **Settings → Domains** and add `techcoma.dev`
6. Update your domain's DNS records as Vercel instructs (usually two A records)

Your site will be live at **techcoma.dev** within minutes! 🎉

---

## 📁 Project Structure

```
techcoma/
├── public/
│   ├── favicon.svg       ← TC logo favicon
│   └── resume.pdf        ← drop your resume here
├── src/
│   ├── components/
│   │   ├── Navbar.jsx + .module.css
│   │   ├── Hero.jsx + .module.css
│   │   ├── Skills.jsx + .module.css
│   │   ├── Projects.jsx + .module.css
│   │   ├── About.jsx + .module.css
│   │   ├── Contact.jsx + .module.css
│   │   └── Footer.jsx + .module.css
│   ├── styles/
│   │   └── global.css    ← CSS variables & resets
│   ├── App.jsx           ← root component
│   └── main.jsx          ← entry point
├── index.html
├── vite.config.js
└── package.json
```

---

Built with React, Vite, and CSS Modules. No UI library dependencies — all custom.
