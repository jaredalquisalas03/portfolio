# Jared's portfolio (GitHub Pages)

Plain HTML, CSS, and JS. No build step.

## Deploy
1. Upload all files to your GitHub repo (keep the folder structure).
2. Go to **Settings > Pages**. Source: **Deploy from a branch**. Branch: **main**, folder **/ (root)**. Save.
3. Open the URL shown after a minute or two.

## Files
- `index.html`: the homepage (hero, method, guardrails, work, services, about, CTA).
- `case-studies/*.html`: one page per build.
- `css/home.css`: colors, fonts, header, buttons, homepage. Colors are variables at the top (`:root`).
- `css/case.css`: extra styles for case studies. Loads after `home.css`.
- `js/nav.js`: menu for the homepage.
- `js/main.js`: menu and click-to-enlarge images on case studies.
- `assets/img/og.png`: link preview image (1200x630).
- `assets/video/`: Lumora and Lead Alert demo videos.

## Edit these
- **Hero text:** top of `index.html`, inside `<section class="hero">`.
- **Method steps:** `<div class="method">` in `index.html`.
- **Guardrail wording:** `<div class="guard">`. Check it matches how your AI agents really behave.
- **Work rows:** `<article class="row">` blocks. Each has a result line and a tag.
- **Booking link:** search `calendar.app.google/6GQ6xeDoHoAtKWQbA` in `index.html` and the case studies.
- **Email and LinkedIn:** the `.links` block in the CTA band.
- **Resume:** replace `Jared_Alquisalas_Resume.pdf` in the root. Keep the name.

## Honesty rules
- All builds are practice builds tested with test contacts. Say so.
- Label numbers as "Target" unless tested. Tested numbers: lead alert 3.9s, lead cleaner 0.4s.
- Do not add client names, testimonials, or results you have not earned.

## Check before publishing
- Play the Lumora video and the YouTube walkthroughs on the live site.
- Confirm the "weekly update" and 7/30-day check-in promises in the method strip.
- Confirm the guardrail wording (no prices, no medical advice, named human handover).
- After changing `og.png`, refresh the preview in LinkedIn's Post Inspector.

## Fonts
Inter and Space Grotesk load from Google Fonts. Remove the font link to use system fonts only.
