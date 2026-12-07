# IBAN validation API

> Free, no API key, CORS enabled. Full guide with a live console: **[toolercat.com/api/iban-validation-api](https://toolercat.com/api/iban-validation-api/?utm_source=github&utm_medium=readme&utm_campaign=docs)**

A free IBAN validation API without a key: checks length for 77 countries and the mod-97 checksum, returns SEPA flag, bank code and readable errors.

## Endpoints

### `GET | POST https://toolercat.com/api/v1/iban/validate`

IBAN length, checksum, country, SEPA and bank code.

| Parameter | In | Required | Description |
|---|---|---|---|
| `iban` | query | yes | IBAN (or JSON body {"iban": "…"} with POST) |

## Request

```bash
curl "https://toolercat.com/api/v1/iban/validate?iban=CY17002001280000001200527600"
```

## Response

```json
{
  "valid": true,
  "iban": "CY17002001280000001200527600",
  "formatted": "CY17 0020 0128 0000 0012 0052 7600",
  "country_code": "CY",
  "country": "Cyprus",
  "sepa": true,
  "check_digits": "17",
  "bban": "002001280000001200527600",
  "bank_code": {
    "value": "002",
    "label": "Bank code"
  },
  "checks": [
    {
      "check": "country",
      "ok": true,
      "message": "Cyprus uses IBAN"
    },
    {
      "check": "length",
      "ok": true,
      "message": "Length 28, expected 28"
    },
    {
      "check": "checksum",
      "ok": true,
      "message": "Check digits (mod 97) are correct"
    }
  ]
}
```

## Code

<details open><summary>JavaScript / TypeScript</summary>

```js
const res = await fetch("https://toolercat.com/api/v1/iban/validate?iban=CY17002001280000001200527600");
if (!res.ok) throw new Error((await res.json()).message);
const data = await res.json();
```
</details>

<details><summary>Python</summary>

```python
import requests

r = requests.get("https://toolercat.com/api/v1/iban/validate?iban=CY17002001280000001200527600", timeout=10)
r.raise_for_status()
data = r.json()
```
</details>

<details><summary>Go</summary>

```go
resp, err := http.Get("https://toolercat.com/api/v1/iban/validate?iban=CY17002001280000001200527600")
if err != nil { log.Fatal(err) }
defer resp.Body.Close()
var data map[string]any
json.NewDecoder(resp.Body).Decode(&data)
```
</details>

<details><summary>PHP</summary>

```php
$data = json_decode(file_get_contents("https://toolercat.com/api/v1/iban/validate?iban=CY17002001280000001200527600"), true);
```
</details>

<details><summary>Ruby</summary>

```ruby
require "net/http"
require "json"

data = JSON.parse(Net::HTTP.get(URI("https://toolercat.com/api/v1/iban/validate?iban=CY17002001280000001200527600")))
```
</details>

<details><summary>C#</summary>

```csharp
using var http = new HttpClient();
var json = await http.GetStringAsync("https://toolercat.com/api/v1/iban/validate?iban=CY17002001280000001200527600");
```
</details>

## FAQ

**Does a valid IBAN mean the account exists?**

No. Validation proves the IBAN is well formed and has correct check digits. Only the receiving bank knows whether the account is open. Use a bank-side check such as SEPA Verification of Payee for that.

**Which countries are supported?**

77 IBAN countries, including the SEPA area, the UK, Ukraine, Turkey, the Gulf states and Brazil.

More questions and use cases: [IBAN validation API on ToolerCat](https://toolercat.com/api/iban-validation-api/?utm_source=github&utm_medium=readme&utm_campaign=faq).

## Related

- [EU VAT number validation API (VIES)](vat-validation-api.md)
- [Country codes API (ISO 3166)](country-codes-api.md)
- [Currency codes API (ISO 4217)](currency-codes-api.md)
- [All endpoints](../README.md#apis)
