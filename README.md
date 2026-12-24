# LivCast website

This is a static HTML/CSS/JavaScript site. GitHub Pages or Netlify can serve it; Netlify is
also configured for the included serverless activation endpoints.

## Optional Paddle checkout integration

Fill all `[[PLACEHOLDER]]` values in the repository before publishing.

Checkout configuration is in `paddle-checkout.js`:

- Set `environment` to `sandbox` or `live`.
- Set `token` to the matching public Paddle client token.
- Set `priceId` to a Paddle price configured for the supported regions and currencies.
- The subscription must include access to the full Android and desktop products.
- Set `successUrl` to the deployed `/thank-you` page.

The checkout integration uses `[[PRICE_ID_LIVCAST_PRO_MONTHLY]]` as its deploy-time
placeholder. The homepage does not show a fixed amount or launch checkout; it directs
customers to LivCast Group for location-specific pricing. Configure and verify regional prices
in Paddle before enabling a purchase flow. Do not publish a single fixed amount.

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

Configure the Paddle webhook for `transaction.completed`, `subscription.activated`,
`subscription.created`, `subscription.updated`, `subscription.canceled`,
`subscription.past_due`, `subscription.paused`, `subscription.resumed`,
`subscription.trialing`, `adjustment.created` and `adjustment.updated`. The handler verifies
`Paddle-Signature`, rejects timestamps older than five minutes and stores processed event
IDs for idempotency. Subscription events keep access in sync with its active status.

The included Redis adapter stores the subscription by a SHA-256 identifier derived from
the purchase email. Deploy with an Upstash Redis REST database. The activation endpoint
returns the `livcast_pro` plan with `mini_camera`, `mini_director`, `ultra` and `ultra_plus`
entitlements. The Android and desktop app clients must recognize this shared plan and its
entitlements before launch; their source code is not present in this website repository.

## Downloads

Mini Pro download badges link to Uptodown. The Windows Studio installer links directly to
Google Drive from `index.html` and `thank-you/index.html`; update both links when replacing
the installer.

Keep the homepage version, size and SHA-256 metadata matched to the linked installer.
Generate a checksum with `sha256sum <file>`.
