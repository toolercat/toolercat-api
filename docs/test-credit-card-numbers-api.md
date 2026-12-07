# Test credit card numbers API

> Free, no API key, CORS enabled. Full guide with a live console: **[toolercat.com/api/test-credit-card-numbers-api](https://toolercat.com/api/test-credit-card-numbers-api/?utm_source=github&utm_medium=readme&utm_campaign=docs)**

A free API with Stripe and Adyen test card numbers: success, declines, 3-D Secure, fraud, debit and prepaid scenarios. JSON for automated payment tests.

## Endpoints

### `GET https://toolercat.com/api/v1/test-cards`

Stripe and Adyen test card numbers by scenario.

| Parameter | In | Required | Description |
|---|---|---|---|
| `q` | query | no | Full-text filter (all words must match) |
| `limit` | query | no | Max items (1–1000) |
| `offset` | query | no | Skip items |
| `provider` | query | no | Stripe or Adyen |
| `brand` | query | no | Visa, Mastercard, Amex… |
| `tag` | query | no | success, decline, 3ds, fraud, debit, prepaid |

## Request

```bash
curl "https://toolercat.com/api/v1/test-cards?provider=Stripe&tag=3ds&limit=2"
```

## Response

```json
{
  "count": 2,
  "total": 6,
  "offset": 0,
  "data": [
    {
      "provider": "Stripe",
      "number": "4000002500003155",
      "brand": "Visa",
      "scenario": "3DS: authenticate unless set up",
      "tags": [
        "3ds"
      ],
      "note": null
    },
    {
      "provider": "Stripe",
      "number": "4000002760003184",
      "brand": "Visa",
      "scenario": "3DS: always authenticate",
      "tags": [
        "3ds"
      ],
      "note": null
    }
  ]
}
```

## Code

<details open><summary>JavaScript / TypeScript</summary>

```js
const res = await fetch("https://toolercat.com/api/v1/test-cards?provider=Stripe&tag=3ds&limit=2");
if (!res.ok) throw new Error((await res.json()).message);
const data = await res.json();
```
</details>

<details><summary>Python</summary>

```python
import requests

r = requests.get("https://toolercat.com/api/v1/test-cards?provider=Stripe&tag=3ds&limit=2", timeout=10)
r.raise_for_status()
data = r.json()
```
</details>

<details><summary>Go</summary>

```go
resp, err := http.Get("https://toolercat.com/api/v1/test-cards?provider=Stripe&tag=3ds&limit=2")
if err != nil { log.Fatal(err) }
defer resp.Body.Close()
var data map[string]any
json.NewDecoder(resp.Body).Decode(&data)
```
</details>

<details><summary>PHP</summary>

```php
$data = json_decode(file_get_contents("https://toolercat.com/api/v1/test-cards?provider=Stripe&tag=3ds&limit=2"), true);
```
</details>

<details><summary>Ruby</summary>

```ruby
require "net/http"
require "json"

data = JSON.parse(Net::HTTP.get(URI("https://toolercat.com/api/v1/test-cards?provider=Stripe&tag=3ds&limit=2")))
```
</details>

<details><summary>C#</summary>

```csharp
using var http = new HttpClient();
var json = await http.GetStringAsync("https://toolercat.com/api/v1/test-cards?provider=Stripe&tag=3ds&limit=2");
```
</details>

## FAQ

**Which providers are included?**

Stripe and Adyen, with the numbers from their testing documentation. Filter by provider, brand or tag.

**Can I use these numbers in production?**

No. They only work in each provider's test mode. In live mode they are declined.

More questions and use cases: [Test credit card numbers API on ToolerCat](https://toolercat.com/api/test-credit-card-numbers-api/?utm_source=github&utm_medium=readme&utm_campaign=faq).

## Related

- [Credit card validation API (Luhn + brand)](credit-card-validation-api.md)
- [Card decline codes API](decline-codes-api.md)
- [BIN lookup API](bin-lookup-api.md)
- [All endpoints](../README.md#apis)
