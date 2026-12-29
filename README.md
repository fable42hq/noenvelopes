# noenvelopes.com

No Envelopes landing page. A plain static site on GitHub Pages, set up the same way as sipcode.co.

- `index.html`: the home page
- `parade.js` and `img/walk/`: the couples and the dog walking across the top
- `story/`: the Noor and Elle sample. Names, date, city and captions are in one block in `story/index.html`
- `oaxaca/`: the Inés and Sam sample. Names, dates, place and details are in one block near the bottom of `oaxaca/index.html`. The party is `party.mp4`
- `site-config.js`: sign-up form key, Meta pixel ID, Google Analytics ID
- `share.png`, `favicon.png`, `apple-touch-icon.png`: link preview and icons

## Sign-ups

The form posts to Web3Forms. Each one arrives by email with the subject "New No Envelopes signup".

## Going live

1. Settings > Pages: deploy from the `main` branch, root folder.
2. At Squarespace Domains, point `noenvelopes.com` at GitHub Pages: A records to 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153, and a CNAME for `www` to `fable42hq.github.io`.
3. Once the domain checks out, turn on Enforce HTTPS.
