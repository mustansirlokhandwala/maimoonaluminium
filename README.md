# Maimoon Aluminium Mart

Official static website for **Maimoon Aluminium Mart** (Est. 1971, Mumbai) — [https://maimoonaluminium.com](https://maimoonaluminium.com).

## Architecture & Security

- **Zero-dependency static site**: Pure semantic HTML5, modular CSS (`assets/css/styles.css`), and strict vanilla JS (`assets/js/main.js`). Legacy Jekyll 3.9, Ruby gems, Grunt, jQuery 1.9.1, MathJax CDN, and Modernizr have been removed.
- **No committed secrets**: Keyless Google Maps embed replaces the previously exposed Maps API key.
- **Browser hardening**: Strict Content-Security-Policy (`script-src 'self'`, zero inline scripts/styles), `Referrer-Policy: strict-origin-when-cross-origin`, `rel="noopener noreferrer"` on external links, and zero `innerHTML` usage on user input.

## Enabling HTTPS on `maimoonaluminium.com`

1. **Remove the stray DNS `A` record at your domain registrar (Namecheap)**:
   - Keep **only** the 4 official GitHub Pages `A` records on `@`:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **Delete** the stray `A` record `162.255.119.92` (Namecheap parking/redirect IP that blocks Let's Encrypt certificate provisioning).
   - Keep the `CNAME` record for `www` pointing to `mustansirlokhandwala.github.io.`.
2. **Enable Enforce HTTPS in GitHub**:
   - Open your repo on GitHub → **Settings → Pages**.
   - Once DNS check shows green (usually 15–60 minutes), tick **Enforce HTTPS**.
3. **Rotate the previously exposed Google Maps API key**:
   - In Google Cloud Console → **APIs & Services → Credentials**, delete or restrict the old key that previously lived in `contactus/index.md`.

## Local Preview

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.
