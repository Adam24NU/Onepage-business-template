# Onepage Business Template

## Overview

Onepage Business Template is a clean, premium one-page website template built for agencies, freelancers, startups, and service brands. The project is intentionally generic, easy to customize, and suitable as a reusable portfolio-ready template repository.

The default placeholder branding uses `StudioName` and neutral content so the project can be adapted without carrying over any business-specific references.

## Features

- Modern one-page layout with a premium minimal aesthetic
- Fully responsive hero, about, services, portfolio, process, contact, and footer sections
- Neutral placeholder content and safe placeholder links
- Lightweight vanilla HTML, CSS, and JavaScript
- Mobile navigation with accessible toggle states
- Scroll reveal animations
- Netlify Forms-ready contact form structure
- Clean structure for quick text, image, color, and link customization

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts: `Cormorant Garamond` and `Manrope`

## Folder Structure

```text
.
├── index.html
├── index.js
├── styles.css
├── package.json
└── README.md
```

## Installation / Local Setup

### Option 1: Open directly

Because this is a static site, you can open `index.html` directly in a browser for quick review.

### Option 2: Run a local server

If you want a local development server:

```bash
npm start
```

This starts a simple static server at `http://localhost:3000`.

## How To Customize

### Text and branding

Update the main placeholder content in [index.html](/Volumes/T9/Website_Templates/Onepage-business-template/index.html):

- Brand name: `StudioName`
- Hero headline and subheadline
- About copy
- Service names and descriptions
- Project names and categories
- Process section content
- Footer copy

### Images and project previews

The current project cards use CSS-based placeholder visuals. You can either:

- Keep the abstract placeholders
- Replace the visual blocks inside the portfolio cards with real images
- Add image assets and swap the placeholder markup for `<img>` elements

Portfolio card markup lives in [index.html](/Volumes/T9/Website_Templates/Onepage-business-template/index.html), and the supporting visual styles live in [styles.css](/Volumes/T9/Website_Templates/Onepage-business-template/styles.css).

### Colors, spacing, and typography

Edit the CSS variables near the top of [styles.css](/Volumes/T9/Website_Templates/Onepage-business-template/styles.css) to quickly change:

- Background colors
- Text colors
- Border colors
- Shadows
- Border radius values
- Font stacks
- Container width

### Links

All project links currently use safe placeholder values such as `#`. Replace them in [index.html](/Volumes/T9/Website_Templates/Onepage-business-template/index.html) with:

- Internal anchors
- Live project URLs
- Case study paths
- Contact destinations

### Contact details

Replace the placeholder email `hello@example.com` in [index.html](/Volumes/T9/Website_Templates/Onepage-business-template/index.html) with your real contact address.

If you use a different form provider, update the form attributes and submission handling as needed.

## Netlify Forms Notes

The contact form is structured for Netlify Forms:

- `name="contact"`
- `method="POST"`
- `data-netlify="true"`
- hidden `form-name` input
- honeypot field via `netlify-honeypot="bot-field"`

Important notes:

- Netlify detects forms from the generated HTML, so keep the form name and hidden input aligned.
- If you substantially rename the form, update both the form `name` and the hidden `form-name` value.
- For custom success behavior, add a thank-you page or JavaScript handling after deployment.

## Deployment

### Netlify

1. Push the repository to GitHub.
2. Create a new Netlify site from the repository.
3. Set the publish directory to the project root.
4. No build command is required for the current static version.
5. Deploy the site.

If you use Netlify Forms, submit the deployed form once to confirm detection.

### Vercel

1. Import the repository into Vercel.
2. Use the default project settings for a static site.
3. Leave the output directory empty unless you add a build step later.
4. Deploy.

If you need form handling on Vercel, connect the contact form to a third-party provider or a serverless function.

## Future Improvements

- Add a dedicated thank-you page for form submissions
- Replace placeholder project visuals with real case study thumbnails
- Introduce a light CMS or headless content source
- Add social links and SEO/Open Graph metadata
- Create alternate color themes
- Add accessibility and performance audits

## License

License placeholder: add your preferred license before public distribution.
