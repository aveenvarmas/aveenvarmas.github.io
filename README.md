# Aveen Varma S — portfolio

Static portfolio site for [aveenvarmas.github.io](https://aveenvarmas.github.io/):
cloud platforms, Kubernetes delivery, Terraform, CI/CD, and SRE projects.

No build step, no external dependencies. Plain HTML, CSS, and vanilla
JavaScript: a typographic hero with a subtle canvas particle field, a flipping
developer ID card, a periodic-table skills grid with category filters, a
project switcher, and horizontally scrolling number cards. Everything is
progressive enhancement — all content is readable with JavaScript disabled,
and motion respects `prefers-reduced-motion`.

## Local preview

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000/>.

## Structure

```text
index.html          Portfolio content and structured metadata
404.html            GitHub Pages not-found page
assets/styles.css   Responsive, accessible, print-friendly styles
assets/main.js      Particles, filters, card flip, project switcher
favicon.svg         Site icon
robots.txt          Crawler guidance
sitemap.xml         Sitemap
.nojekyll           Serve the files exactly as written
```

Project descriptions link to the public reference implementations on
[GitHub](https://github.com/aveenvarmas). System fonts only; no CDN requests,
trackers, cookies, or stock imagery.
