# Endpoint reference

Generated from `src/publicapi.js` by `tools-src/api/make_page.mjs`. API version 1.0.0. Base URL: `https://toolercat.com/api/v1`.

Kinds: **static** — bundled reference data, fast and stable · **live** — calls an outside source (cached), shares the site's lookup limit.

## Payments

### `GET /api/v1/mcc`

List Merchant Category Codes (ISO 18245).

| Parameter | In | Required | Description | Example |
|---|---|---|---|---|
| `q` | query | no | Full-text filter (all words must match) |  |
| `limit` | query | no | Max items (1–1000) | `50` |
| `offset` | query | no | Skip items | `0` |
| `high_risk` | query | no | Only codes acquirers often treat as high-risk | `true` |

```bash
curl "https://toolercat.com/api/v1/mcc?q=hotel"
```

Kind: static · Web tool: https://toolercat.com/mcc/

### `GET /api/v1/mcc/{code}`

One MCC by its 4-digit code.

| Parameter | In | Required | Description | Example |
|---|---|---|---|---|
| `code` | path | yes | 4-digit MCC | `5411` |

```bash
curl "https://toolercat.com/api/v1/mcc/5411"
```

Kind: static · Web tool: https://toolercat.com/mcc/

### `GET /api/v1/decline-codes`

Card decline / response codes with retry advice.

| Parameter | In | Required | Description | Example |
|---|---|---|---|---|
| `q` | query | no | Full-text filter (all words must match) |  |
| `limit` | query | no | Max items (1–1000) | `50` |
| `offset` | query | no | Skip items | `0` |
| `scheme` | query | no | ISO 8583, Visa, Mastercard or Stripe | `ISO 8583` |
| `type` | query | no | soft, hard or ok | `soft` |

```bash
curl "https://toolercat.com/api/v1/decline-codes?type=hard"
```

Kind: static · Web tool: https://toolercat.com/decline-codes/

### `GET /api/v1/decline-codes/{code}`

One decline code (e.g. 05, 51, do_not_honor).

| Parameter | In | Required | Description | Example |
|---|---|---|---|---|
| `code` | path | yes | Response code | `51` |
| `scheme` | query | no | Narrow to one scheme |  |

```bash
curl "https://toolercat.com/api/v1/decline-codes/51"
```

Kind: static · Web tool: https://toolercat.com/decline-codes/

### `GET /api/v1/chargeback-codes`

Visa and Mastercard chargeback reason codes.

| Parameter | In | Required | Description | Example |
|---|---|---|---|---|
| `q` | query | no | Full-text filter (all words must match) |  |
| `limit` | query | no | Max items (1–1000) | `50` |
| `offset` | query | no | Skip items | `0` |
| `network` | query | no | Visa or Mastercard | `Visa` |
| `category` | query | no | Fraud, Authorization, Processing Error, Consumer Dispute | `Fraud` |

```bash
curl "https://toolercat.com/api/v1/chargeback-codes?network=Visa&category=Fraud"
```

Kind: static · Web tool: https://toolercat.com/chargeback-codes/

### `GET /api/v1/chargeback-codes/{code}`

One chargeback reason code (10.4, 4837…).

| Parameter | In | Required | Description | Example |
|---|---|---|---|---|
| `code` | path | yes | Reason code | `10.4` |
| `network` | query | no | Visa or Mastercard |  |

```bash
curl "https://toolercat.com/api/v1/chargeback-codes/10.4"
```

Kind: static · Web tool: https://toolercat.com/chargeback-codes/

### `GET /api/v1/test-cards`

Stripe and Adyen test card numbers by scenario.

| Parameter | In | Required | Description | Example |
|---|---|---|---|---|
| `q` | query | no | Full-text filter (all words must match) |  |
| `limit` | query | no | Max items (1–1000) | `50` |
| `offset` | query | no | Skip items | `0` |
| `provider` | query | no | Stripe or Adyen | `Stripe` |
| `brand` | query | no | Visa, Mastercard, Amex… | `Visa` |
| `tag` | query | no | success, decline, 3ds, fraud, debit, prepaid | `3ds` |

```bash
curl "https://toolercat.com/api/v1/test-cards?provider=Stripe&tag=decline"
```

Kind: static · Web tool: https://toolercat.com/test-cards/

## Validators

### `GET | POST /api/v1/card/validate`

Luhn check, brand and length for a card number (test numbers only).

| Parameter | In | Required | Description | Example |
|---|---|---|---|---|
| `number` | query | yes | Card number (or JSON body {"number": "…"} with POST) | `4242424242424242` |

```bash
curl "https://toolercat.com/api/v1/card/validate?number=4242424242424242"
```

Kind: static · Web tool: https://toolercat.com/card-validator/

### `GET | POST /api/v1/iban/validate`

IBAN length, checksum, country, SEPA and bank code.

| Parameter | In | Required | Description | Example |
|---|---|---|---|---|
| `iban` | query | yes | IBAN (or JSON body {"iban": "…"} with POST) | `GB82WEST12345698765432` |

```bash
curl "https://toolercat.com/api/v1/iban/validate?iban=GB82WEST12345698765432"
```

Kind: static · Web tool: https://toolercat.com/iban-validator/

## Developer

### `GET /api/v1/http-status`

HTTP status codes with causes and fixes.

| Parameter | In | Required | Description | Example |
|---|---|---|---|---|
| `q` | query | no | Full-text filter (all words must match) |  |
| `limit` | query | no | Max items (1–1000) | `50` |
| `offset` | query | no | Skip items | `0` |
| `class` | query | no | 1xx … 5xx | `4xx` |

```bash
curl "https://toolercat.com/api/v1/http-status?class=5xx"
```

Kind: static · Web tool: https://toolercat.com/http-status-codes/

### `GET /api/v1/http-status/{code}`

One HTTP status: meaning, causes, fixes, webhook notes.

| Parameter | In | Required | Description | Example |
|---|---|---|---|---|
| `code` | path | yes | 3-digit status | `429` |

```bash
curl "https://toolercat.com/api/v1/http-status/429"
```

Kind: static · Web tool: https://toolercat.com/http-status-codes/

## Reference

### `GET /api/v1/countries`

ISO 3166 countries: alpha-2/3, numeric, phone code, currency, TLD.

| Parameter | In | Required | Description | Example |
|---|---|---|---|---|
| `q` | query | no | Full-text filter (all words must match) |  |
| `limit` | query | no | Max items (1–1000) | `50` |
| `offset` | query | no | Skip items | `0` |
| `currency` | query | no | Only countries using this ISO 4217 code | `EUR` |

```bash
curl "https://toolercat.com/api/v1/countries?currency=EUR"
```

Kind: static · Web tool: https://toolercat.com/country-codes/

### `GET /api/v1/countries/{code}`

One country by alpha-2, alpha-3 or numeric code.

| Parameter | In | Required | Description | Example |
|---|---|---|---|---|
| `code` | path | yes | CY, CYP or 196 | `CY` |

```bash
curl "https://toolercat.com/api/v1/countries/CY"
```

Kind: static · Web tool: https://toolercat.com/country-codes/

### `GET /api/v1/currencies`

ISO 4217 currencies: numeric code, symbol, minor units, countries.

| Parameter | In | Required | Description | Example |
|---|---|---|---|---|
| `q` | query | no | Full-text filter (all words must match) |  |
| `limit` | query | no | Max items (1–1000) | `50` |
| `offset` | query | no | Skip items | `0` |

```bash
curl "https://toolercat.com/api/v1/currencies?q=dollar"
```

Kind: static · Web tool: https://toolercat.com/currency-codes/

### `GET /api/v1/currencies/{code}`

One currency by alphabetic or numeric code.

| Parameter | In | Required | Description | Example |
|---|---|---|---|---|
| `code` | path | yes | EUR or 978 | `EUR` |

```bash
curl "https://toolercat.com/api/v1/currencies/EUR"
```

Kind: static · Web tool: https://toolercat.com/currency-codes/

## Live lookups

### `GET /api/v1/bin/{bin}`

Card BIN / IIN lookup: scheme, type, issuer, country.

| Parameter | In | Required | Description | Example |
|---|---|---|---|---|
| `bin` | path | yes | First 6–8 digits | `424242` |

```bash
curl "https://toolercat.com/api/v1/bin/424242"
```

Kind: live · Web tool: https://toolercat.com/bin-checker/

### `GET /api/v1/ip/{ip}`

IP geolocation: country, city, ASN, timezone. Use /ip/me for the caller.

| Parameter | In | Required | Description | Example |
|---|---|---|---|---|
| `ip` | path | yes | IPv4/IPv6 or "me" | `8.8.8.8` |

```bash
curl "https://toolercat.com/api/v1/ip/8.8.8.8"
```

Kind: live · Web tool: https://toolercat.com/what-is-my-ip/

### `GET /api/v1/vat/{number}`

EU VAT number check via VIES.

| Parameter | In | Required | Description | Example |
|---|---|---|---|---|
| `number` | path | yes | VAT with country prefix | `IE6388047V` |

```bash
curl "https://toolercat.com/api/v1/vat/IE6388047V"
```

Kind: live · Web tool: https://toolercat.com/vat-checker/

### `GET /api/v1/fx`

Exchange rate (central bank reference rates).

| Parameter | In | Required | Description | Example |
|---|---|---|---|---|
| `from` | query | yes | Base currency | `EUR` |
| `to` | query | yes | Quote currency | `USD` |

```bash
curl "https://toolercat.com/api/v1/fx?from=EUR&to=USD"
```

Kind: live · Web tool: https://toolercat.com/currency-converter/

### `GET /api/v1/holidays/{country}/{year}`

Public holidays for a country and year.

| Parameter | In | Required | Description | Example |
|---|---|---|---|---|
| `country` | path | yes | Alpha-2 code | `CY` |
| `year` | path | yes | 2000–2100 | `2027` |

```bash
curl "https://toolercat.com/api/v1/holidays/CY/2027"
```

Kind: live · Web tool: https://toolercat.com/business-days-calculator/
