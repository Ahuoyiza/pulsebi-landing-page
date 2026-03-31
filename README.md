# Pulse BI — Landing Site

> **Connect your tools. Get told what to do next.**
> The AI-powered business intelligence layer built for African entrepreneurs.

---

## Project Overview

This is the marketing landing site for **Pulse BI** — a SaaS product that connects African SMBs' existing tools (Paystack, WhatsApp, Google Sheets, Instagram, bank statements, paper records) and delivers plain-language business insights via WhatsApp, email, and an in-app dashboard.

Built with plain HTML, CSS, and vanilla JS. No frameworks. No build step required.

---

## File Structure

```
pulse-bi/
├── index.html          # Home page (hero, how it works teaser, features, waitlist)
├── about.html          # About page (mission, team)
├── how-it-works.html   # How It Works page (3-step flow, integrations, full features)
├── css/
│   ├── main.css        # CSS variables, global styles, all reusable components
│   ├── nav.css         # Fixed navbar, hamburger menu, mobile drawer
│   └── animations.css  # Scroll fade-ins, keyframe animations
├── js/
│   ├── main.js         # Intersection Observer scroll animations, smooth scroll
│   └── nav.js          # Hamburger toggle, active link, waitlist CTA scroll
├── assets/
│   └── icons/          # Place any custom SVG icons here
├── .gitignore
└── README.md
```

---

## How to Run Locally

No build step needed. Open directly in your browser:

```bash
# Option 1: Open index.html directly
open index.html

# Option 2: Serve with Python (recommended — avoids CORS issues)
python3 -m http.server 3000
# Then visit http://localhost:3000

# Option 3: Use the VS Code Live Server extension
# Right-click index.html → "Open with Live Server"
```

---

## How to Deploy to Vercel

1. Push this folder to a GitHub repository.

2. Go to [vercel.com](https://vercel.com) and click **Add New Project**.

3. Import your GitHub repository.

4. Vercel will auto-detect this as a static site. Leave all settings as defaults.

5. Click **Deploy**.

Your site will be live at `https://your-project-name.vercel.app`.

**To set a custom domain:** Go to your Vercel project → Settings → Domains → Add your domain.

---

## How to Add the Google Form Embed URL

1. Go to [forms.google.com](https://forms.google.com) and open your waitlist form.
2. Click **Send** (top right) → click the **`<>`** (Embed) tab.
3. Copy the URL inside `src="..."` from the iframe code — it looks like:
   ```
   https://docs.google.com/forms/d/e/XXXXXXXXXXXXXXXX/viewform?embedded=true
   ```
4. Open `index.html` and find this comment:
   ```html
   <!-- PASTE GOOGLE FORM EMBED SRC URL HERE -->
   ```
5. Replace `PASTE_GOOGLE_FORM_EMBED_SRC_URL_HERE` in the `<iframe src="...">` with your URL.
6. Save the file and redeploy.

> **Dark theme note:** The iframe uses CSS `filter: invert(1) hue-rotate(180deg)` to approximate a dark theme on the Google Form. If your form has custom branding you want preserved, remove that CSS rule or add the class `no-invert` to the iframe element.

---

## Brand Reference

| Token | Value |
|---|---|
| Background | `#0A0A0A` |
| Primary accent (orange) | `#F4A261` |
| Secondary (teal) | `#2A9D8F` |
| Tertiary (red-orange) | `#E76F51` |
| Text | `#F0EBE1` |
| Muted | `#888888` |
| Heading font | Georgia (serif, italic bold) |
| Body font | System sans-serif |

All tokens are defined as CSS variables in `css/main.css` under `:root`.

---

## Contact

**Sophia Ahuoyiza Abubakr** — Founder & CEO
sophieoyiza@gmail.com
