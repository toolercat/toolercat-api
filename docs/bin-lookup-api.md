# BIN lookup API

> Free, no API key, CORS enabled. Full guide with a live console: **[toolercat.com/api/bin-lookup-api](https://toolercat.com/api/bin-lookup-api/?utm_source=github&utm_medium=readme&utm_campaign=docs)**

A free BIN / IIN lookup API, no key: send the first 6–8 card digits, get scheme, debit or credit, prepaid flag, issuing bank and country as JSON.

## Endpoints

### `GET https://toolercat.com/api/v1/bin/{bin}`

Card BIN / IIN lookup: scheme, type, issuer, country.

| Parameter | In | Required | Description |
|---|---|---|---|
| `bin` | path | yes | First 6–8 digits |

## Request

```bash
curl "https://toolercat.com/api/v1/bin/424242"
```

## Response (example, live values change)

```json
{
  "scheme": "visa",
  "type": "credit",
  "brand": "Classic",
  "prepaid": false,
  "bank": {
    "name": "Example Bank",
    "url": null,
    "phone": null,
    "city": null
  },
  "country": {
    "name": "United States of America",
    "alpha2": "US",
    "currency": "USD",
    "emoji": "🇺🇸"
  },
  "source": "handyapi"
}
```

## Code

<details open><summary>JavaScript / TypeScript</summary>

```js
const res = await fetch("https://toolercat.com/api/v1/bin/424242");
if (!res.ok) throw new Error((await res.json()).message);
const data = await res.json();
```
</details>

<details><summary>Python</summary>

```python
import requests

r = requests.get("https://toolercat.com/api/v1/bin/424242", timeout=10)
r.raise_for_status()
data = r.json()
```
</details>

<details><summary>Go</summary>

```go
resp, err := http.Get("https://toolercat.com/api/v1/bin/424242")
if err != nil { log.Fatal(err) }
defer resp.Body.Close()
var data map[string]any
json.NewDecoder(resp.Body).Decode(&data)
```
</details>

<details><summary>PHP</summary>

```php
$data = json_decode(file_get_contents("https://toolercat.com/api/v1/bin/424242"), true);
```
</details>

<details><summary>Ruby</summary>

```ruby
require "net/http"
require "json"

data = JSON.parse(Net::HTTP.get(URI("https://toolercat.com/api/v1/bin/424242")))
```
</details>

<details><summary>C#</summary>

```csharp
using var http = new HttpClient();
var json = await http.GetStringAsync("https://toolercat.com/api/v1/bin/424242");
```
</details>

## FAQ

**Is this BIN lookup API really free?**

Yes. You can make up to 1,000 requests per day from one IP without a key. BIN lookups also count toward the site lookup limit of 300 per IP per day, because each new BIN is checked against an outside database. Cache results on your side: BIN data rarely changes.

**6-digit or 8-digit BIN?**

Since 2022 Visa and Mastercard issue 8-digit BINs, so send 8 digits when you have them. The API uses the first 8 digits and falls back to 6 when only 6 are known.

More questions and use cases: [BIN lookup API on ToolerCat](https://toolercat.com/api/bin-lookup-api/?utm_source=github&utm_medium=readme&utm_campaign=faq).

## Related

- [Credit card validation API (Luhn + brand)](credit-card-validation-api.md)
- [Test credit card numbers API](test-credit-card-numbers-api.md)
- [IP geolocation API](ip-geolocation-api.md)
- [All endpoints](../README.md#apis)
