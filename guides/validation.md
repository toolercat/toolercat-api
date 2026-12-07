# Validate cards and IBANs before calling your PSP

A typo in a card number or IBAN costs you a PSP call, a decline in your metrics and an annoyed customer. Catch it in the form first.

## Cards: Luhn, brand, length

```bash
curl "https://toolercat.com/api/v1/card/validate?number=4242424242424242"
```

```json
{
  "valid": true, "luhn": true, "length": 16, "length_ok": true,
  "brand": { "id": "visa", "name": "Visa", "cvv_length": 3, "lengths": [13, 16, 19] },
  "bin": "424242", "last4": "4242",
  "test_card": [{ "provider": "Stripe", "scenario": "Successful payment", "tags": ["success"] }]
}
```

Use `brand.cvv_length` to set the CVC field (3 or 4 digits) and `brand.id` to show the card logo.

You can also POST JSON, which keeps the number out of URLs and logs:

```bash
curl -X POST https://toolercat.com/api/v1/card/validate -H 'Content-Type: application/json' -d '{"number":"378282246310005"}'
```

> Use test numbers only. For real card data, run the Luhn check in your own code: it is 10 lines, and the brand ranges are in this response if you want to copy them.

## IBAN: country, length, checksum, SEPA, bank code

```bash
curl "https://toolercat.com/api/v1/iban/validate?iban=DE89370400440532013000"
```

```json
{
  "valid": true, "iban": "DE89370400440532013000", "formatted": "DE89 3704 0044 0532 0130 00",
  "country_code": "DE", "country": "Germany", "sepa": true, "check_digits": "89",
  "bank_code": { "value": "37040044", "label": "Bankleitzahl" },
  "checks": [
    { "check": "country", "ok": true, "message": "Germany uses IBAN" },
    { "check": "length", "ok": true, "message": "Length 22, expected 22" },
    { "check": "checksum", "ok": true, "message": "Check digits (mod 97) are correct" }
  ]
}
```

`checks` tells the user *what* is wrong: a wrong length usually means a missing character; a wrong checksum usually means a typo.

## Recipe: React form field

```jsx
async function checkIban(value) {
  const r = await fetch('https://toolercat.com/api/v1/iban/validate?iban=' + encodeURIComponent(value));
  const j = await r.json();
  if (r.status === 400) return 'Enter an IBAN like DE89 3704 0044 0532 0130 00';
  return j.valid ? null : j.checks.find(c => !c.ok).message;
}
```

Call it on blur, not on every key press.

## More checks

- BIN / issuer: `GET /api/v1/bin/424242` (scheme, type, bank, country)
- EU VAT number: `GET /api/v1/vat/IE6388047V` (via VIES)

Web tools: https://toolercat.com/card-validator/ · https://toolercat.com/iban-validator/
