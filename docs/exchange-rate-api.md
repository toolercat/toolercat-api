# Exchange rate API

> Free, no API key, CORS enabled. Full guide with a live console: **[toolercat.com/api/exchange-rate-api](https://toolercat.com/api/exchange-rate-api/?utm_source=github&utm_medium=readme&utm_campaign=docs)**

A free currency exchange rate API without a key: daily reference rates from central banks for 30+ currencies. One request, JSON, CORS enabled.

## Endpoints

### `GET https://toolercat.com/api/v1/fx`

Exchange rate (central bank reference rates).

| Parameter | In | Required | Description |
|---|---|---|---|
| `from` | query | yes | Base currency |
| `to` | query | yes | Quote currency |

## Request

```bash
curl "https://toolercat.com/api/v1/fx?from=EUR&to=USD"
```

## Response (example, live values change)

```json
{
  "base": "EUR",
  "quote": "USD",
  "rate": 1.0835,
  "date": "2026-12-04",
  "source": "Frankfurter (central bank reference rates)"
}
```

## Code

<details open><summary>JavaScript / TypeScript</summary>

```js
const res = await fetch("https://toolercat.com/api/v1/fx?from=EUR&to=USD");
if (!res.ok) throw new Error((await res.json()).message);
const data = await res.json();
```
</details>

<details><summary>Python</summary>

```python
import requests

r = requests.get("https://toolercat.com/api/v1/fx?from=EUR&to=USD", timeout=10)
r.raise_for_status()
data = r.json()
```
</details>

<details><summary>Go</summary>

```go
resp, err := http.Get("https://toolercat.com/api/v1/fx?from=EUR&to=USD")
if err != nil { log.Fatal(err) }
defer resp.Body.Close()
var data map[string]any
json.NewDecoder(resp.Body).Decode(&data)
```
</details>

<details><summary>PHP</summary>

```php
$data = json_decode(file_get_contents("https://toolercat.com/api/v1/fx?from=EUR&to=USD"), true);
```
</details>

<details><summary>Ruby</summary>

```ruby
require "net/http"
require "json"

data = JSON.parse(Net::HTTP.get(URI("https://toolercat.com/api/v1/fx?from=EUR&to=USD")))
```
</details>

<details><summary>C#</summary>

```csharp
using var http = new HttpClient();
var json = await http.GetStringAsync("https://toolercat.com/api/v1/fx?from=EUR&to=USD");
```
</details>

## FAQ

**How often are rates updated?**

Once per working day, around 16:00 CET for ECB currencies. The date field tells you the rate date.

**Which currencies are supported?**

About 30 major currencies from central bank reference rates, including USD, EUR, GBP, JPY, CHF, PLN, CZK, SEK, NOK, CAD, AUD and CNY.

More questions and use cases: [Exchange rate API on ToolerCat](https://toolercat.com/api/exchange-rate-api/?utm_source=github&utm_medium=readme&utm_campaign=faq).

## Related

- [Currency codes API (ISO 4217)](currency-codes-api.md)
- [public holidays API](public-holidays-api.md)
- [Country codes API (ISO 3166)](country-codes-api.md)
- [All endpoints](../README.md#apis)
