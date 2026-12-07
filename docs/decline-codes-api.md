# Card decline codes API

> Free, no API key, CORS enabled. Full guide with a live console: **[toolercat.com/api/decline-codes-api](https://toolercat.com/api/decline-codes-api/?utm_source=github&utm_medium=readme&utm_campaign=docs)**

A free API for card decline and response codes: ISO 8583, Visa, Mastercard and Stripe codes with soft/hard type, retry advice and customer message.

## Endpoints

### `GET https://toolercat.com/api/v1/decline-codes`

Card decline / response codes with retry advice.

| Parameter | In | Required | Description |
|---|---|---|---|
| `q` | query | no | Full-text filter (all words must match) |
| `limit` | query | no | Max items (1–1000) |
| `offset` | query | no | Skip items |
| `scheme` | query | no | ISO 8583, Visa, Mastercard or Stripe |
| `type` | query | no | soft, hard or ok |

### `GET https://toolercat.com/api/v1/decline-codes/{code}`

One decline code (e.g. 05, 51, do_not_honor).

| Parameter | In | Required | Description |
|---|---|---|---|
| `code` | path | yes | Response code |
| `scheme` | query | no | Narrow to one scheme |

## Request

```bash
curl "https://toolercat.com/api/v1/decline-codes/do_not_honor"
```

## Response

```json
{
  "code": "do_not_honor",
  "scheme": "Stripe",
  "title": "Do not honor",
  "type": "soft",
  "retry": "Maybe",
  "customer_message": "Your card was declined.",
  "merchant_action": "Equivalent to 05.",
  "url": "https://toolercat.com/decline-codes/do_not_honor/"
}
```

## Code

<details open><summary>JavaScript / TypeScript</summary>

```js
const res = await fetch("https://toolercat.com/api/v1/decline-codes/do_not_honor");
if (!res.ok) throw new Error((await res.json()).message);
const data = await res.json();
```
</details>

<details><summary>Python</summary>

```python
import requests

r = requests.get("https://toolercat.com/api/v1/decline-codes/do_not_honor", timeout=10)
r.raise_for_status()
data = r.json()
```
</details>

<details><summary>Go</summary>

```go
resp, err := http.Get("https://toolercat.com/api/v1/decline-codes/do_not_honor")
if err != nil { log.Fatal(err) }
defer resp.Body.Close()
var data map[string]any
json.NewDecoder(resp.Body).Decode(&data)
```
</details>

<details><summary>PHP</summary>

```php
$data = json_decode(file_get_contents("https://toolercat.com/api/v1/decline-codes/do_not_honor"), true);
```
</details>

<details><summary>Ruby</summary>

```ruby
require "net/http"
require "json"

data = JSON.parse(Net::HTTP.get(URI("https://toolercat.com/api/v1/decline-codes/do_not_honor")))
```
</details>

<details><summary>C#</summary>

```csharp
using var http = new HttpClient();
var json = await http.GetStringAsync("https://toolercat.com/api/v1/decline-codes/do_not_honor");
```
</details>

## FAQ

**What is the difference between a soft and a hard decline?**

A soft decline is temporary: low balance, a limit, a risk check, or a request for authentication. Retrying later or with 3-D Secure can work. A hard decline is final for that card: stolen, closed, invalid number. Ask the customer for another card.

**Are Stripe decline codes included?**

Yes, common Stripe decline_code values such as insufficient_funds, do_not_honor and generic_decline. Use ?scheme=Stripe to list them.

More questions and use cases: [Card decline codes API on ToolerCat](https://toolercat.com/api/decline-codes-api/?utm_source=github&utm_medium=readme&utm_campaign=faq).

## Related

- [Chargeback reason codes API](chargeback-codes-api.md)
- [Test credit card numbers API](test-credit-card-numbers-api.md)
- [HTTP status codes API](http-status-codes-api.md)
- [All endpoints](../README.md#apis)
