# Credit card validation API (Luhn + brand)

> Free, no API key, CORS enabled. Full guide with a live console: **[toolercat.com/api/credit-card-validation-api](https://toolercat.com/api/credit-card-validation-api/?utm_source=github&utm_medium=readme&utm_campaign=docs)**

A free credit card number validation API: Luhn checksum, card brand from IIN ranges, valid lengths and CVC length. For test numbers and form logic.

## Endpoints

### `GET | POST https://toolercat.com/api/v1/card/validate`

Luhn check, brand and length for a card number (test numbers only).

| Parameter | In | Required | Description |
|---|---|---|---|
| `number` | query | yes | Card number (or JSON body {"number": "…"} with POST) |

## Request

```bash
curl "https://toolercat.com/api/v1/card/validate?number=5555555555554444"
```

## Response

```json
{
  "valid": true,
  "luhn": true,
  "length": 16,
  "length_ok": true,
  "brand": {
    "id": "mastercard",
    "name": "Mastercard",
    "cvv_length": 3,
    "lengths": [
      16
    ]
  },
  "bin": "555555",
  "last4": "4444",
  "test_card": [
    {
      "provider": "Stripe",
      "scenario": "Successful payment",
      "tags": [
        "success"
      ]
    },
    {
      "provider": "Adyen",
      "scenario": "Success (credit, GB)",
      "tags": [
        "success"
      ]
    }
  ]
}
```

## Code

<details open><summary>JavaScript / TypeScript</summary>

```js
const res = await fetch("https://toolercat.com/api/v1/card/validate?number=5555555555554444");
if (!res.ok) throw new Error((await res.json()).message);
const data = await res.json();
```
</details>

<details><summary>Python</summary>

```python
import requests

r = requests.get("https://toolercat.com/api/v1/card/validate?number=5555555555554444", timeout=10)
r.raise_for_status()
data = r.json()
```
</details>

<details><summary>Go</summary>

```go
resp, err := http.Get("https://toolercat.com/api/v1/card/validate?number=5555555555554444")
if err != nil { log.Fatal(err) }
defer resp.Body.Close()
var data map[string]any
json.NewDecoder(resp.Body).Decode(&data)
```
</details>

<details><summary>PHP</summary>

```php
$data = json_decode(file_get_contents("https://toolercat.com/api/v1/card/validate?number=5555555555554444"), true);
```
</details>

<details><summary>Ruby</summary>

```ruby
require "net/http"
require "json"

data = JSON.parse(Net::HTTP.get(URI("https://toolercat.com/api/v1/card/validate?number=5555555555554444")))
```
</details>

<details><summary>C#</summary>

```csharp
using var http = new HttpClient();
var json = await http.GetStringAsync("https://toolercat.com/api/v1/card/validate?number=5555555555554444");
```
</details>

## FAQ

**Does a valid result mean the card can be charged?**

No. It means the number is well formed. Only an authorization through a payment provider tells you if the card is real, active and has funds.

**Should I send real card numbers?**

No. Use this API with test numbers, or for learning. For real cards, run the Luhn check in your own code — it is about 10 lines — so card data never leaves your PCI scope.

More questions and use cases: [Credit card validation API (Luhn + brand) on ToolerCat](https://toolercat.com/api/credit-card-validation-api/?utm_source=github&utm_medium=readme&utm_campaign=faq).

## Related

- [Test credit card numbers API](test-credit-card-numbers-api.md)
- [BIN lookup API](bin-lookup-api.md)
- [IBAN validation API](iban-validation-api.md)
- [All endpoints](../README.md#apis)
