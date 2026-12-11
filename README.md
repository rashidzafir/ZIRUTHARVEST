# Zirut Harvest

The public storefront and back office are independently deployable Next.js App Router apps in one npm workspace. The storefront preserves the original Mithila artwork, product catalogue, assortment builder, wholesale pricing and links. Public content and the catalogue render at build time. Checkout and wholesale enquiry recording use same-origin API routes.

| Location | Responsibility |
| --- | --- |
| `apps/web` | Public storefront, checkout, Razorpay webhook, wholesale enquiries |
| `apps/admin` | MySQL-backed admin sign-in, retail orders and fulfillment, wholesale enquiries |
| `packages/commerce` | Product catalogue, prices in integer paise, wholesale rates, cart validation |
| `packages/db` | MySQL pool, transactions, shared database types, administrator password hashing |
| `database` | Versioned MySQL schema |

## Run locally

Use Node.js 22 or newer and MySQL 8.4 LTS for new installations.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. The catalogue, marketplace links, cart and WhatsApp quotes work without credentials. To enable the database features:

1. Create a MySQL database. Copy the root, web and admin `.env.example` files to `.env`, `apps/web/.env.local` and `apps/admin/.env.local` respectively. Set `DATABASE_URL` in each. Percent-encode special characters in the URL username and password.
2. Run `npm run db:migrate` with the schema owner's credentials.
3. Set a temporary `ZIRUT_ADMIN_PASSWORD` environment variable to a password of at least 14 characters. Run `npm run admin:create -- admin@example.com`, then unset the variable. Repeat with a unique password for each administrator.
4. Run `npm run dev:admin` in a second terminal. Open `http://localhost:3001` to sign in. Restart either app after editing its environment.

Shopper accounts are optional. To enable them, supply the storefront's Supabase URL and publishable key, enable Google and/or phone authentication in Supabase, and allow the storefront homepage in its redirect configuration. Public purchases use guest checkout.

## Deploy

- Build from the workspace root with `npm ci`, then `npm run build -w @zirut/web` or `npm run build -w @zirut/admin`. Start each app with its matching `npm run start -w @zirut/web` or `npm run start -w @zirut/admin` command. Deploy to a Next.js Node runtime with access to MySQL.
- Point the main domain at the web deployment and the admin subdomain at the admin deployment. Set `SITE_URL` and `ADMIN_URL` to their exact HTTPS origins, for example `https://www.zirutharvest.com` and `https://admin.zirutharvest.com`. Redirect any alternate main-domain hostname to the chosen canonical host. Set the URL at build time for public metadata and at runtime for request checks.
- Apply migrations before running either deployment against the new schema. Use separate MySQL credentials for schema migrations and each runtime. The web runtime needs access to `orders` and `wholesale_enquiries`. The admin runtime needs read access to both, update access to orders, insert access to fulfillment history, and read/write access to accounts, sessions and login rate limits. Set `DATABASE_TLS=true` and configure the database CA if needed. Schedule database backups and prune expired rows from `admin_sessions` and `rate_limits` as part of normal database maintenance.
- Configure the Razorpay test key ID, key secret and webhook signing secret in the web app. Enable payment auto-capture in the Razorpay dashboard and subscribe to `payment.captured` at `https://<storefront-host>/api/razorpay/webhook`. Run a complete test payment on a staging origin and confirm the order becomes paid in admin before switching to live credentials. Keep test and live databases separate.
- The admin dashboard tracks payment capture and fulfillment. Manage refunds and disputes in the Razorpay dashboard. A wholesale record represents a quote form submission and WhatsApp handoff. The buyer sends the message in WhatsApp.

References for setup: [Next.js deployment](https://nextjs.org/docs/app/getting-started/deploying), [Razorpay Standard Checkout](https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps), [Razorpay webhook validation](https://razorpay.com/docs/webhooks/validate-test), and [Razorpay payment capture](https://razorpay.com/docs/payments/payments/capture-settings).

## Maintain and verify

Update retail product data in `packages/commerce/src/catalog-data.ts` and wholesale rates in `packages/commerce/src/index.ts`. Deploy the web app after updating shared catalogue data. Orders store a snapshot of purchased items and prices for fulfillment.

```sh
npm run lint
npm run typecheck
npm test
npm run build
```
