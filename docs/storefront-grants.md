# Storefront grants (custom hosts)

A branded storefront is an org's host `<name>.sc-market.space`, stored in
`org_premium_tiers.custom_domain`. Site admins grant, change and revoke it in
Admin › Premium (`AdminPremiumController`: admin, MFA step-up, main-site
origin only). The host gets credentialed CORS to the API, and visitors use
their normal SC Market session there.

## Rules

- Only `<label>.sc-market.space` can be granted (`normalizeCustomDomain`,
  with the storefront subdomain rules in `services/storefront/subdomain.ts`).
  Never an external domain the org controls: sessions are not host-scoped
  (`docs/scoped-whitelabel-sessions.md` is not implemented), so whoever
  controls a credentialed origin's JavaScript acts as every visitor.
- `PREMIUM_HOSTS` (env) is staff-controlled; it should list only hosts we
  serve. Startup logs a warning for any host outside sc-market.space.
- Containment on a custom origin: the route denylist and admin-role masking in
  `middleware/custom-origin.ts`, and the Socket.IO room scope in
  `clients/messaging/socket-scope.ts` (only the org's offer and order chats).

## Granting

1. Grant in Admin › Premium with the subdomain.
2. In Cloudflare: add the host as a custom domain of the frontend Pages
   project (this adds the DNS record).

## Revoking (or changing the domain)

The API side happens on save (`afterStorefrontDomainChange`): the CORS cache
and the white-label site cache are dropped in that process (other processes
follow within 60 s and 30 s), and that process's open Socket.IO connections
from the old host are closed (other processes close theirs on the next room
join).

Then, by hand, in Cloudflare:

- [ ] Remove the old host from the Pages project's custom domains.
- [ ] Delete its DNS record (CNAME) in the sc-market.space zone.

Until both are gone, the frontend keeps serving on that host (as the main
site), with the API refusing its CORS.
