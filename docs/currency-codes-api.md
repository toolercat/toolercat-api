# Currency codes API (ISO 4217)

> Free, no API key, CORS enabled. Full guide with a live console: **[toolercat.com/api/currency-codes-api](https://toolercat.com/api/currency-codes-api/?utm_source=github&utm_medium=readme&utm_campaign=docs)**

A free ISO 4217 currency codes API: alphabetic and numeric codes, symbol, minor units (decimals) and the countries that use each currency. JSON, no key.

## Endpoints

### `GET https://toolercat.com/api/v1/currencies`

ISO 4217 currencies: numeric code, symbol, minor units, countries.

| Parameter | In | Required | Description |
|---|---|---|---|
| `q` | query | no | Full-text filter (all words must match) |
| `limit` | query | no | Max items (1–1000) |
| `offset` | query | no | Skip items |

### `GET https://toolercat.com/api/v1/currencies/{code}`

One currency by alphabetic or numeric code.

| Parameter | In | Required | Description |
|---|---|---|---|
| `code` | path | yes | EUR or 978 |

## Request

```bash
curl "https://toolercat.com/api/v1/currencies/JPY"
```

## Response

```json
{
  "code": "JPY",
  "numeric": "392",
  "name": "Japanese Yen",
  "symbol": "¥",
  "decimals": 0,
  "countries": [
    "Japan"
  ]
}
```

## Code

<details open><summary>JavaScript / TypeScript</summary>

```js
const res = await fetch("https://toolercat.com/api/v1/currencies/JPY");
if (!res.ok) throw new Error((await res.json()).message);
const data = await res.json();
```
</details>

<details><summary>Python</summary>

```python
import requests

r = requests.get("https://toolercat.com/api/v1/currencies/JPY", timeout=10)
r.raise_for_status()
data = r.json()
```
</details>

<details><summary>Go</summary>

```go
resp, err := http.Get("https://toolercat.com/api/v1/currencies/JPY")
if err != nil { log.Fatal(err) }
defer resp.Body.Close()
var data map[string]any
json.NewDecoder(resp.Body).Decode(&data)
```
</details>

<details><summary>PHP</summary>

```php
$data = json_decode(file_get_contents("https://toolercat.com/api/v1/currencies/JPY"), true);
```
</details>

<details><summary>Ruby</summary>

```ruby
require "net/http"
require "json"

data = JSON.parse(Net::HTTP.get(URI("https://toolercat.com/api/v1/currencies/JPY")))
```
</details>

<details><summary>C#</summary>

```csharp
using var http = new HttpClient();
var json = await http.GetStringAsync("https://toolercat.com/api/v1/currencies/JPY");
```
</details>

## FAQ

**Which currencies have 0 or 3 decimals?**

Zero: JPY, KRW, VND, CLP, ISK and others. Three: BHD, KWD, OMR, JOD, TND, LYD, IQD. Query the list and filter on decimals.

**Can I look up by numeric code?**

Yes: /api/v1/currencies/978 returns EUR.

More questions and use cases: [Currency codes API (ISO 4217) on ToolerCat](https://toolercat.com/api/currency-codes-api/?utm_source=github&utm_medium=readme&utm_campaign=faq).

## Related

- [exchange rate API](exchange-rate-api.md)
- [Country codes API (ISO 3166)](country-codes-api.md)
- [IBAN validation API](iban-validation-api.md)
- [All endpoints](../README.md#apis)
