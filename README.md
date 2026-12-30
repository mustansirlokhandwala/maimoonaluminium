# Maimoon Aluminium Mart

Official static website for **Maimoon Aluminium Mart** (Est. 1971, Mumbai) — [https://maimoonaluminium.com](https://maimoonaluminium.com).

## Architecture & Security

- **Zero-dependency static site**: Pure semantic HTML5, modular CSS (`assets/css/styles.css`), and strict vanilla JS (`assets/js/main.js`). Legacy Jekyll 3.9, Ruby gems, Grunt, jQuery 1.9.1, MathJax CDN, and Modernizr have been removed.
- **No committed secrets**: Uses a keyless Google Maps embed with no API keys committed to the repository.
- **Browser hardening**: Strict Content-Security-Policy (`script-src 'self'`, zero inline scripts/styles), `Referrer-Policy: strict-origin-when-cross-origin`, `rel="noopener noreferrer"` on external links, and zero `innerHTML` usage on user input.

## Local Preview

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.
