# Forest M. — Personal Portfolio

A responsive personal portfolio built with semantic HTML, modular CSS, and vanilla JavaScript. No build step or framework is required.

## 1. Project structure

```text
forest-m-portfolio/
├── index.html                 # Main single-page portfolio
├── pages/
│   ├── about.html             # Extended About page
│   └── case-studies/          # Individual project case studies
├── css/
│   ├── style.css              # Shared site styles and design tokens
│   ├── intro.css              # Opening signature animation
│   ├── responsive.css         # Responsive layouts and mobile styles
│   └── case-study.css         # About and case-study page styles
├── js/
│   ├── main.js                # Global enhancements and footer year
│   ├── intro.js               # Intro animation and skip control
│   ├── navigation.js          # Sticky/mobile navigation and active links
│   ├── animations.js          # Scroll reveal effects
│   ├── projects.js            # Certificate preview lightbox
│   └── contact.js             # FormSubmit contact form integration
└── assets/
    ├── icons/                 # Favicon
    └── images/                # Profile and certificate images
```

## 2. Run locally

1. Extract the ZIP.
2. Open the `forest-m-portfolio` folder in Visual Studio Code.
3. Install the **Live Server** extension if you do not already have it.
4. Right-click `index.html` and choose **Open with Live Server**.
5. The site should open at an address similar to `http://127.0.0.1:5500`.

Do not open the page by double-clicking `index.html` when testing the contact form. Use Live Server or a deployed website so browser requests can be sent correctly.

## 3. Where to edit things

- **Main page content:** `index.html`
- **Extended About content:** `pages/about.html`
- **Project case studies:** `pages/case-studies/`
- **Colors, typography, spacing, and shared components:** `css/style.css`
- **Intro and responsive styles:** `css/intro.css` and `css/responsive.css`
- **Case-study page styles:** `css/case-study.css`
- **Interactions:** individual files in `js/`
- **Profile photos:** `assets/images/profile/`
- **Certificate images:** `assets/images/certificates/`
- **Browser tab icon:** `assets/icons/favicon.svg`

Keep paths relative to the HTML page being edited. Pages inside `pages/` use `../` to reach the project root; case studies use `../../`.

## 4. Contact form setup

The form is configured in `js/contact.js` to submit through FormSubmit to **mkyngc@gmail.com**.

1. Run the site using Live Server or deploy it.
2. Submit a genuine test message through the Contact form.
3. Check the recipient Gmail inbox, Spam, Promotions, and All Mail for FormSubmit's activation email.
4. Open the activation email and follow its confirmation link.
5. Submit another test message and verify that it arrives.

The first-time activation must be completed before normal delivery can be relied on. The website code alone cannot activate the recipient address. Never put an email password or other secret in the website code.

The visible email link opens a Gmail compose page addressed to the portfolio owner; it is separate from the Send Message form.

## 5. Customize before publishing

- Replace the profile photos with the images you want to publish and update their `alt` text.
- Replace certificate placeholders and update each card's image path, title, issuer, and date.
- Review project descriptions and case studies so they accurately describe your own role and work.
- Add real LinkedIn and GitHub profile URLs; remove or keep disabled any social links that are not ready.
- Add each project's real deployed URL before enabling its **Visit Live** link.
- Review contact details and the recipient address in `js/contact.js`.

## 6. Design palette

- Forest Gray: `#435146`
- Charcoal: `#1C1C1C`
- Sage Green: `#4A6958`
- Deep Evergreen: `#1B2922`

## Notes

- The site uses vanilla JavaScript and does not need npm, Composer, or a database.
- Google Fonts requires an internet connection; fallback fonts are defined in the CSS.
- Keep the folder structure intact when moving or deploying the site so relative links continue to work.
