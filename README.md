# RoadCraft Pvt. Ltd. — Website

A professional, fully responsive website for a tar and asphalt road construction company.

---

## 📁 Folder Structure

```
roadcraft/
├── index.html          ← Main HTML (single-page with all sections)
├── css/
│   └── style.css       ← All styles (CSS variables, layout, responsive)
├── js/
│   └── main.js         ← All JavaScript (navbar, counters, projects, forms)
├── images/
│   └── favicon.svg     ← Browser tab icon
└── README.md           ← This file
```

---

## 🚀 Getting Started

### Option A — Open directly (quickest)
1. Unzip the downloaded file
2. Double-click `index.html`
3. The site opens in your default browser

> Note: Google Maps embed requires an internet connection. All other sections work fully offline.

### Option B — Local web server (recommended)

**Using Python (built-in):**
```bash
cd roadcraft
python3 -m http.server 8080
# Visit http://localhost:8080
```

**Using VS Code:**
Install the **Live Server** extension → right-click `index.html` → "Open with Live Server"

**Using Node.js:**
```bash
npx serve roadcraft
```

---

## 🎨 Sections Included

| Section               | Description                                              |
|-----------------------|----------------------------------------------------------|
| **Hero**              | Full-screen with animated background, tagline, stats     |
| **Highlights Strip**  | Yellow bar with 4 key company strengths                  |
| **About Us**          | Team stats, Mission/Vision/Values, overlapping images    |
| **Services**          | 4 service cards with hover animations                    |
| **Process**           | 5-step construction workflow                             |
| **Projects**          | 6 portfolio cards with category filter buttons           |
| **Testimonials**      | 6 client reviews with star ratings                       |
| **CTA Banner**        | Call-to-action strip                                     |
| **Get a Quote**       | Full form with file upload & success animation           |
| **Contact**           | Info cards, Google Maps embed, contact form              |
| **Footer**            | 4-column with newsletter signup, quick links, socials    |

---

## ✏️ Customisation Guide

### Change Company Name
Search for `RoadCraft` in `index.html` and replace with your company name.

### Change Contact Details
In `index.html`, find the **Contact** section and update:
- Address
- Phone numbers
- Email addresses
- Working hours

### Change Colors
Open `css/style.css` and edit the `:root` block at the top:
```css
:root {
  --yellow:  #F5C518;   /* Primary brand color */
  --black:   #0A0A0A;   /* Dark backgrounds   */
  --dark:    #111111;   /* Section backgrounds */
}
```

### Add/Edit Projects
Open `js/main.js` and find the `PROJECTS` array. Add or edit objects:
```js
{
  id: 7,
  category: 'large',        // 'small' | 'medium' | 'large'
  scale: 'Large',
  name: 'Your Project Name',
  location: 'City, State',
  length: '30 KM',
  year: '2024',
  img: 'https://your-image-url.jpg',
  desc: 'Short project description.',
}
```

### Replace Google Maps
In `index.html`, find the `<iframe>` inside `.map-wrapper` and replace the `src` with your own Google Maps embed URL.

### Enable Form Submission
The forms currently simulate submission (no backend). To connect a real backend:
1. Replace the `submitForm()` function in `js/main.js` with a `fetch()` POST request
2. Or use services like **Formspree**, **EmailJS**, or **Netlify Forms**

**Formspree example:**
```html
<form action="https://formspree.io/f/YOUR_ID" method="POST">
```

### Add Social Media Links
In `index.html`, search for `href="#"` next to social icons and replace with your actual URLs.

---

## 📦 External Dependencies (CDN, no install needed)

| Library     | Purpose              |
|-------------|----------------------|
| Google Fonts | Oswald + Barlow fonts |
| Font Awesome 6 | All icons          |
| AOS 2.3.4   | Scroll animations    |

All loaded from CDN — no npm or build tools required.

---

## 📱 Browser Support

- Chrome / Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

---

## 📄 License

This website template is created for **RoadCraft Pvt. Ltd.** and is intended for private use.
Replace placeholder content (images, names, phone numbers) with real company data before going live.

---

*Built with HTML5 · CSS3 · Vanilla JavaScript · No frameworks required*
