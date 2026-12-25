# Threat model: kelvin.ink

A static site with no backend, login, database or cookies. The repository is public, and every update to `main` is published.

## What we protect

1. **Kelvin's private details:** phone, WhatsApp, address, client names.
2. **The domain and publishing rights.** Nobody else can publish as kelvin.ink.
3. **Visitors' privacy and trust.**

## Must hold

1. **Never commit private contact details,** including in code, screenshots and test data. The public email is the only exception. Git history is public too, so deleting later does not help.
2. **Never commit secrets.** IDs in `src/config.ts` appear on the page, so only public values belong there.
3. **Tracking is off by default.** GA4 and Meta Pixel load only when an ID is set. Tell visitors what is collected before turning them on.
4. **Keep visitor input out of URLs and analytics events.** utm values record the ad source only. They live in `sessionStorage` and are added to the email subject.
5. **URL parameters are untrusted.** Use utm values as plain text, never as HTML.
6. **Avoid third-party scripts and npm dependencies** where possible.
7. **Keep the deploy workflow at minimum permissions:** read code, write Pages, get an OIDC token.

## Accepted risks

- The public email receives spam.
- Visitors can alter utm values, so ad source data is only a guide.
- GitHub Pages does not allow custom security headers.

## Do not over-engineer

No code is needed for SQL injection, CSRF, sessions, rate limiting or permissions. None of them exist here.

## Ask Kelvin first

Turning on tracking, adding a form or third-party embed, changing the domain or DNS, or publishing new personal details.

## Reporting a problem

Email hi@kelvin.ink. Do not put exploit details in a public issue.
