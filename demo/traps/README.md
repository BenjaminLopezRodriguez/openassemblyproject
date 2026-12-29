# Demo traps

Tests Gelato's Code check. Every value here is invented. Nothing is served, and there's no database behind it.

## It should find

- `.env.production`: a database login, and a Supabase key
- `.env`: an AI provider key
- `app/api/refunds/route.ts`: a refund anyone can delete

## It should leave alone

- `.env.example` and `.env.local`: blanks to fill in, and a database on your own computer
- `app/api/orders/route.ts`: the sign-in check is in a helper
- `app/api/contact/route.ts`: anyone may send a contact form
- `app/api/webhooks/payments/route.ts`: it checks the signature
- `schema.sql`: items belong to their order, so deleting them together is right. One comment only talks about a delete that spreads.
- `tests/orders.test.ts`: a test that clears its own data
