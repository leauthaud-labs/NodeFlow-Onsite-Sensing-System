# Deployment

GitHub Pages serves this repository from its root. There is no build step for
the site itself: what is committed is what is published.

## Before the first public deploy

These three are placeholders and must be replaced.

1. **Contact address.** `assets/js/config.js` ships with
   `contactEmail: "REPLACE-ME@example.org"`. While that value is there, the
   footer, the privacy policy, the terms and the 404 page all print
   "Contact details coming soon" instead of a link, so nothing invented is
   shown to visitors. Put the real project address in and the link appears
   everywhere at once.

2. **The submission endpoint.** `server/apps-script/Code.gs` is the endpoint
   this site is written against: it validates the body, caps field lengths,
   rate limits per email and globally, and stops submitted text from being
   evaluated as a spreadsheet formula. Paste it over the current Apps Script,
   redeploy as a web app, and put the new `/exec` URL in `config.js`.

3. **The site address.** Canonical links, `sitemap.xml`, `robots.txt` and the
   Open Graph tags all name
   `https://leauthaud-labs.github.io/NodeFlow-Onsite-Sensing-System/`, and `404.html`
   has `<base href="/NodeFlow-Onsite-Sensing-System/">`. If the site moves to
   its own domain or the repository is renamed, update those together. The 404
   page loads unstyled on a local server because of that line, which is
   expected.

## Every deploy

1. Edit `data/sensor_configuration.xlsx`.
2. `python3 tools/build.py`
3. `python3 tools/verify_sketches.py`, which compiles every sketch the form can
   produce. Any change to the Arduino templates or to the spreadsheet can break
   a combination you did not think to try by hand.
4. No cache step. The service worker fetches every file from the network
   first and keeps its stored copy only for offline use, so visitors get the
   new version on their next page load. GitHub Pages can hold an old copy for
   up to about 10 minutes. Change `CACHE_NAME` in `sw.js` only if you need to
   throw away every visitor's stored copy at once.
5. Check the pages still load over a local server:
   `python3 -m http.server 8000`, then `http://localhost:8000`. The page
   detects localhost and unregisters the service worker, so you always see your
   current files while developing.
6. Commit and push to the default branch.

## The user guide

The grower-facing guide is published as
`assets/docs/nodeflow-user-guide.pdf` and linked from the Summary and
Instructions box. Its LaTeX source is kept outside the repository, so only the
built PDF is version controlled.

The link is hidden until that file exists. The page asks the server for it and
only shows the link if something other than an error comes back, so shipping
without the PDF costs you a link rather than giving growers a dead one. Build
the PDF and copy it into `assets/docs/` and the link appears by itself.

Rebuild it whenever the guide's facts change: the pin assignments, the five
minute adapter interval, the one sensor limit on direct wiring, or the
calibration readings.

## When adding a page

- Copy the head block from an existing page. It carries the title, the
  description, the canonical link, the CSP, the Open Graph tags and the icons.
- Give it its own `<title>` and `<meta name="description">`. No two pages
  should share either.
- Add it to `sitemap.xml`, and to `APP_SHELL` in `sw.js` if it should work
  offline.
- Add it to the footer if a visitor would ever want to find it.

## When adding a third-party resource

Every page carries `default-src 'self'`. A font from a CDN, an embedded video
or a hosted analytics script will be blocked with nothing in the interface to
say so. Either inline the resource, or widen the CSP in every page's head. Adding a
tracker also means rewriting the "no third-party trackers" claim in
`privacy.html`; do not leave that page saying something the site no longer
does.

## Checking a deploy landed

- Open the site in a private window. A private window has no old service
  worker, so it shows what a new visitor gets.
- In an ordinary window you used before the deploy, reload the page and
  confirm the change shows. Allow about 10 minutes for GitHub Pages to catch
  up.
- Generate a file end to end and confirm a row arrives in the spreadsheet.
