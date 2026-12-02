# Kamal Rajput · Portfolio

Static portfolio site for Kamal Rajput, freelance developer (websites and automation).

No build step: plain HTML, CSS and JavaScript, ready for GitHub Pages or any static host.

## Structure

```
index.html                 Home: desktop-style portfolio (windows, dock, Spotlight); see below
classic/index.html         Backup of the original home page (shader hero, bento, accordion, contact)
desktop/index.html         Redirect from the old /desktop/ address to the home page
work/*.html                Case study pages
assets/css/style.css       All styles (dark theme, design tokens at the top)
assets/css/desktop.css     Desktop home styles
assets/js/desktop.js       Desktop home: window manager, dock, apps, content data
assets/js/main.js          Classic page and case pages: WebGL shader, text rotate, scroll tilt, glowing cards,
                           accordion, globe, clock, contact form, curtain footer
assets/favicon.svg
404.html
```

## Run locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Contact form

The Mail app on the home page and the "Request a call" form on the classic page both post to [FormSubmit](https://formsubmit.co) using Kamal's email address (in `assets/js/desktop.js` and in the form's `action` attribute in `classic/index.html`). No account is needed. The **first** submission sends a confirmation email to that address. Click the link in it once, and every request after that is delivered to the inbox.

## Editing content

- Case study copy lives in `work/*.html`. Each page has a `TODO(Kamal)` comment where real details, screenshots and the tech stack go.
- Colors and fonts are defined as tokens at the top of `assets/css/style.css`.

## Home page: desktop version

A second take on the portfolio laid out like a computer desktop: icons you double-click, windows you can drag, resize and snap to the screen edges, a magnifying dock, Spotlight search (Ctrl K / ⌘K) and Launchpad. The window manager is a plain-JS port of the 21st.dev "Desktop OS" component.

- `index.html`, `assets/css/desktop.css`, `assets/js/desktop.js`. No build step, no libraries.
- All copy (case studies, services, stack) lives in the data block at the top of `assets/js/desktop.js`.
- Links to `index.html#work`, `#services`, `#call` and `#about` open the matching window, so the case pages' nav still works.
- The original home page is kept at `classic/` (marked noindex) and linked from the menu bar as "Classic site".
- Mail posts to the same FormSubmit address as the home page form.
- Case study windows link to the full pages in `work/`, and the Showreel app plays `assets/img/man-at-desk-loop.webm`.
