# LivCast website

This is a static HTML/CSS/JavaScript site. GitHub Pages or Netlify can serve it; Netlify is
also configured for the included serverless activation endpoints.

## Pricing and checkout

The homepage lists the free LivCast Mini Pro tier plus one-time Android ($19), Windows Studio ($49), and Pro Bundle ($59) prices. Regional PPP adjustments are intended to apply through Dodo Payments.

Dodo checkout URLs are not configured yet. The three paid pricing cards have `data-dodo-checkout` identifiers and temporarily route visitors to `/contact?plan=...`; replace their `href` values with the corresponding Dodo checkout URLs when available.

The Netlify Paddle webhook and activation endpoints remain legacy code and are not connected to the pricing cards.

## Downloads

Mini Pro download badges link to Uptodown. The Windows Studio installer links directly to
Google Drive from `index.html` and `thank-you/index.html`; update both links when replacing
the installer.

Keep the homepage version, size and SHA-256 metadata matched to the linked installer.
Generate a checksum with `sha256sum <file>`.
