# LivCast website

This is a static HTML/CSS/JavaScript site. GitHub Pages or Netlify can serve it; Netlify is
also configured for the included serverless activation endpoints.

## Paddle setup

Fill all `[[PLACEHOLDER]]` values in the repository before publishing.

Front-end Paddle configuration is in `paddle-checkout.js`:

- Set `environment` to `sandbox` or `live`.
- Set `token` to the matching public Paddle client token.
- Set `priceIds.ultra` and `priceIds.ultra_plus`.
- Create Paddle desktop USD prices of $20 for Ultra and $50 for Ultra Plus.
- Configure separate mobile app-only USD prices of $5 and $10 if the app stores support them.
- Set `successUrl` to the deployed `/thank-you` page.

Server-side Netlify environment variables:

```text
PADDLE_ENV=sandbox
PADDLE_API_KEY=
PADDLE_WEBHOOK_SECRET=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

`PADDLE_API_KEY` is reserved for future server-side Paddle API calls and must remain in
the Netlify environment. Never commit it or `PADDLE_WEBHOOK_SECRET`.

Netlify endpoints are:

- `POST /api/paddle-webhook`
- `GET /api/activation-status?email=...`

Configure the Paddle webhook for `transaction.completed`, `adjustment.created` and
`adjustment.updated`. The handler verifies `Paddle-Signature`, rejects timestamps older
than five minutes and stores processed event IDs for idempotency.

The included Redis adapter stores the paid plan by a SHA-256 identifier derived from the
purchase email. Deploy with an Upstash Redis REST database. Before connecting the desktop
and Android apps, inspect their existing licence/login implementation and map the
`ultra`/`ultra_plus`/`basic` value to the same plan flag they already use. No existing
activation API or PayChangu mark-paid code was present in this static repository, so no
app source change was invented.

## Downloads

Place the actual installers at:

- `downloads/LivCast-Mini-Pro.apk`
- `downloads/LivCast-Studio-Setup.exe`

The download section must retain the version, size and SHA-256 metadata and those values
must match the files uploaded. Generate a checksum with `sha256sum <file>`.
