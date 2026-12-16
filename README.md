# Aveen Varma S — portfolio

Static portfolio site for [aveenvarmas.github.io](https://aveenvarmas.github.io/):
cloud platforms, Kubernetes delivery, Terraform, CI/CD, and SRE projects.

There is no build step and there are no external dependencies. The site is
plain HTML, CSS, and a small amount of vanilla JavaScript for progressive
enhancement.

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
assets/main.js      Current year, section highlighting, subtle reveals
favicon.svg         Site icon
robots.txt          Crawler guidance
sitemap.xml         Sitemap
.nojekyll           Serve the files exactly as written
```

## Notes

- Project descriptions link to the public reference implementations on
  [GitHub](https://github.com/aveenvarmas).
- System fonts only; no CDN requests, trackers, cookies, or stock imagery.
- Content remains available with JavaScript disabled.
- Motion respects `prefers-reduced-motion`.
