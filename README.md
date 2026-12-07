# ToolerCat API — free public API for payments & developer data

[![Free](https://img.shields.io/badge/price-free-brightgreen)](https://toolercat.com/api/?utm_source=github&utm_medium=readme&utm_campaign=badge) [![No API key](https://img.shields.io/badge/auth-none-blue)](https://toolercat.com/api/?utm_source=github&utm_medium=readme&utm_campaign=badge) [![OpenAPI 3.1](https://img.shields.io/badge/OpenAPI-3.1-6BA539)](https://toolercat.com/api/v1/openapi.json) [![CORS](https://img.shields.io/badge/CORS-enabled-orange)](#rules)

Free REST API with JSON responses for **BIN lookup, IBAN validation, MCC codes, card decline codes, chargeback reason codes, test credit card numbers, credit card (Luhn) validation, IP geolocation, EU VAT (VIES) validation, exchange rates, public holidays, ISO country and currency codes and HTTP status codes**.

No sign-up. No API key. CORS enabled — call it from the browser, a backend or a test suite.

```bash
curl https://toolercat.com/api/v1/bin/424242
curl "https://toolercat.com/api/v1/iban/validate?iban=DE89370400440532013000"
curl https://toolercat.com/api/v1/decline-codes/51
```

**Base URL:** `https://toolercat.com/api/v1` · **Docs & live console:** [toolercat.com/api](https://toolercat.com/api/?utm_source=github&utm_medium=readme&utm_campaign=readme) · **OpenAPI:** [openapi.json](openapi.json) · **Postman:** [collection](postman_collection.json)

## APIs

| API | Endpoint | Docs |
|---|---|---|
| **BIN lookup API** — Send the first 6 to 8 digits of a card and get the card scheme, card type, issuing bank and country back as JSON | `/bin/{bin}` | [GitHub](docs/bin-lookup-api.md) · [site](https://toolercat.com/api/bin-lookup-api/?utm_source=github&utm_medium=readme&utm_campaign=table) |
| **IBAN validation API** — Check an IBAN before you send a payout or create a SEPA mandate | `/iban/validate` | [GitHub](docs/iban-validation-api.md) · [site](https://toolercat.com/api/iban-validation-api/?utm_source=github&utm_medium=readme&utm_campaign=table) |
| **MCC code API** — All merchant category codes (ISO 18245) with descriptions and a high-risk flag | `/mcc`, `/mcc/{code}` | [GitHub](docs/mcc-code-api.md) · [site](https://toolercat.com/api/mcc-code-api/?utm_source=github&utm_medium=readme&utm_campaign=table) |
| **Card decline codes API** — Turn a decline code like 05, 51 or do_not_honor into a meaning, a soft or hard decline flag, retry advice and a message you can show the customer | `/decline-codes`, `/decline-codes/{code}` | [GitHub](docs/decline-codes-api.md) · [site](https://toolercat.com/api/decline-codes-api/?utm_source=github&utm_medium=readme&utm_campaign=table) |
| **Chargeback reason codes API** — Visa and Mastercard chargeback reason codes with what the cardholder claims, the evidence that wins the dispute and how to prevent the next one | `/chargeback-codes`, `/chargeback-codes/{code}` | [GitHub](docs/chargeback-codes-api.md) · [site](https://toolercat.com/api/chargeback-codes-api/?utm_source=github&utm_medium=readme&utm_campaign=table) |
| **Test credit card numbers API** — Official sandbox card numbers for Stripe and Adyen, tagged by scenario: success, decline, 3-D Secure, fraud, debit and prepaid | `/test-cards` | [GitHub](docs/test-credit-card-numbers-api.md) · [site](https://toolercat.com/api/test-credit-card-numbers-api/?utm_source=github&utm_medium=readme&utm_campaign=table) |
| **Credit card validation API (Luhn + brand)** — Check a card number with the Luhn algorithm and detect the brand — Visa, Mastercard, Amex, Discover, JCB, UnionPay, Maestro, Mir, Elo and more — with valid lengths and CVC length | `/card/validate` | [GitHub](docs/credit-card-validation-api.md) · [site](https://toolercat.com/api/credit-card-validation-api/?utm_source=github&utm_medium=readme&utm_campaign=table) |
| **IP geolocation API** — Get the country, city, timezone, ASN and network owner of any IPv4 or IPv6 address | `/ip/{ip}` | [GitHub](docs/ip-geolocation-api.md) · [site](https://toolercat.com/api/ip-geolocation-api/?utm_source=github&utm_medium=readme&utm_campaign=table) |
| **EU VAT number validation API (VIES)** — Check an EU VAT number against VIES, the European Commission's official system, and get the validity plus the registered company name and address | `/vat/{number}` | [GitHub](docs/vat-validation-api.md) · [site](https://toolercat.com/api/vat-validation-api/?utm_source=github&utm_medium=readme&utm_campaign=table) |
| **Exchange rate API** — Get the daily reference exchange rate between two currencies | `/fx` | [GitHub](docs/exchange-rate-api.md) · [site](https://toolercat.com/api/exchange-rate-api/?utm_source=github&utm_medium=readme&utm_campaign=table) |
| **Public holidays API** — Get the public holidays of a country for any year | `/holidays/{country}/{year}` | [GitHub](docs/public-holidays-api.md) · [site](https://toolercat.com/api/public-holidays-api/?utm_source=github&utm_medium=readme&utm_campaign=table) |
| **Country codes API (ISO 3166)** — All 250 ISO 3166-1 countries and territories with alpha-2, alpha-3 and numeric codes, international calling code, currency and top-level domain | `/countries`, `/countries/{code}` | [GitHub](docs/country-codes-api.md) · [site](https://toolercat.com/api/country-codes-api/?utm_source=github&utm_medium=readme&utm_campaign=table) |
| **Currency codes API (ISO 4217)** — Every active ISO 4217 currency with its alphabetic and numeric code, symbol, number of decimals (minor units) and the countries that use it | `/currencies`, `/currencies/{code}` | [GitHub](docs/currency-codes-api.md) · [site](https://toolercat.com/api/currency-codes-api/?utm_source=github&utm_medium=readme&utm_campaign=table) |
| **HTTP status codes API** — Every common HTTP status code with a short description, a full explanation, typical causes, fixes and what webhook providers do when your endpoint returns it | `/http-status`, `/http-status/{code}` | [GitHub](docs/http-status-codes-api.md) · [site](https://toolercat.com/api/http-status-codes-api/?utm_source=github&utm_medium=readme&utm_campaign=table) |

## Quick start

**JavaScript**

```js
const card = await (await fetch("https://toolercat.com/api/v1/card/validate?number=4242424242424242")).json();
console.log(card.valid, card.brand.name); // true "Visa"
```

**Python**

```python
import requests
mcc = requests.get("https://toolercat.com/api/v1/mcc/5812").json()
print(mcc["description"])  # Eating Places and Restaurants
```

**Search lists**

```bash
curl "https://toolercat.com/api/v1/mcc?q=hotel"
curl "https://toolercat.com/api/v1/test-cards?provider=Stripe&tag=3ds"
curl "https://toolercat.com/api/v1/countries?currency=EUR"
curl "https://toolercat.com/api/v1/http-status?class=5xx"
```

## Rules

- **Free limit:** 1,000 requests per IP per UTC day. Live lookups (BIN, IP, VAT, FX, holidays) also count toward the site lookup limit (300/day).
- **Headers:** `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`; a `429` adds `Retry-After`.
- **Lists:** `{ "count", "total", "offset", "data": [] }` with `q`, `limit` (1–1000), `offset`.
- **Errors:** `{ "error": "not_found", "message": "…", "docs": "…" }` with 400, 404, 405, 429 or 503.
- **Pretty JSON:** add `?pretty`.
- **Privacy:** request contents are not stored. Use test card numbers only.

## Guides

- [Show human decline messages and retry the right payments](guides/decline-codes.md)
- [Test cards for Stripe and Adyen in your CI](guides/test-cards.md)
- [Validate cards and IBANs before calling your PSP](guides/validation.md)
- [ISO countries and currencies without a dependency](guides/countries-currencies.md)
- [Chargeback reason codes: evidence checklist for disputes](guides/chargebacks.md)

## Examples

- [Node.js: decline-aware retry policy](examples/node/decline-retry.mjs)
- [Python: validate a CSV of IBANs](examples/python/validate_ibans.py)
- [Bash: BIN lookup from the terminal](examples/bash/bin.sh)

## All endpoints

**Payments**

- `GET /mcc` — List Merchant Category Codes (ISO 18245)
- `GET /mcc/{code}` — One MCC by its 4-digit code
- `GET /decline-codes` — Card decline / response codes with retry advice
- `GET /decline-codes/{code}` — One decline code (e.g. 05, 51, do_not_honor)
- `GET /chargeback-codes` — Visa and Mastercard chargeback reason codes
- `GET /chargeback-codes/{code}` — One chargeback reason code (10.4, 4837…)
- `GET /test-cards` — Stripe and Adyen test card numbers by scenario

**Validators**

- `GET | POST /card/validate` — Luhn check, brand and length for a card number (test numbers only)
- `GET | POST /iban/validate` — IBAN length, checksum, country, SEPA and bank code

**Developer**

- `GET /http-status` — HTTP status codes with causes and fixes
- `GET /http-status/{code}` — One HTTP status: meaning, causes, fixes, webhook notes

**Reference**

- `GET /countries` — ISO 3166 countries: alpha-2/3, numeric, phone code, currency, TLD
- `GET /countries/{code}` — One country by alpha-2, alpha-3 or numeric code
- `GET /currencies` — ISO 4217 currencies: numeric code, symbol, minor units, countries
- `GET /currencies/{code}` — One currency by alphabetic or numeric code

**Live lookups**

- `GET /bin/{bin}` — Card BIN / IIN lookup: scheme, type, issuer, country
- `GET /ip/{ip}` — IP geolocation: country, city, ASN, timezone. Use /ip/me for the caller
- `GET /vat/{number}` — EU VAT number check via VIES
- `GET /fx` — Exchange rate (central bank reference rates)
- `GET /holidays/{country}/{year}` — Public holidays for a country and year

Full parameter reference: [docs/endpoints.md](docs/endpoints.md).

## Need more?

Higher limits, an API key and an uptime promise are planned for the most used endpoints. Tell us what you are building: [toolercat.com/contact](https://toolercat.com/contact/?utm_source=github&utm_medium=readme&utm_campaign=readme).

## About

Made by [ToolerCat](https://toolercat.com/?utm_source=github&utm_medium=readme&utm_campaign=readme) — free online tools for developers and payment QA: [webhook tester](https://toolercat.com/webhook-tester/?utm_source=github&utm_medium=readme&utm_campaign=readme), [JSON formatter](https://toolercat.com/json-formatter/?utm_source=github&utm_medium=readme&utm_campaign=readme), [HMAC generator](https://toolercat.com/hmac-generator/?utm_source=github&utm_medium=readme&utm_campaign=readme), [test card generator](https://toolercat.com/card-generator/?utm_source=github&utm_medium=readme&utm_campaign=readme) and more.

Code samples in this repository are MIT licensed. The API data is provided as is; check critical values with your acquirer or the card schemes.
