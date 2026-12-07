# Country codes API (ISO 3166)

> Free, no API key, CORS enabled. Full guide with a live console: **[toolercat.com/api/country-codes-api](https://toolercat.com/api/country-codes-api/?utm_source=github&utm_medium=readme&utm_campaign=docs)**

A free country codes API: all ISO 3166-1 countries with alpha-2, alpha-3 and numeric codes, phone calling code, currency and internet domain. JSON, no key.

## Endpoints

### `GET https://toolercat.com/api/v1/countries`

ISO 3166 countries: alpha-2/3, numeric, phone code, currency, TLD.

| Parameter | In | Required | Description |
|---|---|---|---|
| `q` | query | no | Full-text filter (all words must match) |
| `limit` | query | no | Max items (1–1000) |
| `offset` | query | no | Skip items |
| `currency` | query | no | Only countries using this ISO 4217 code |

### `GET https://toolercat.com/api/v1/countries/{code}`

One country by alpha-2, alpha-3 or numeric code.

| Parameter | In | Required | Description |
|---|---|---|---|
| `code` | path | yes | CY, CYP or 196 |

## Request

```bash
curl "https://toolercat.com/api/v1/countries/DE"
```

## Response

```json
{
  "name": "Germany",
  "alpha2": "DE",
  "alpha3": "DEU",
  "numeric": "276",
  "calling_code": "+49",
  "currency": "EUR",
  "tld": ".de"
}
```

## Code

<details open><summary>JavaScript / TypeScript</summary>

```js
const res = await fetch("https://toolercat.com/api/v1/countries/DE");
if (!res.ok) throw new Error((await res.json()).message);
const data = await res.json();
```
</details>

<details><summary>Python</summary>

```python
import requests

r = requests.get("https://toolercat.com/api/v1/countries/DE", timeout=10)
r.raise_for_status()
data = r.json()
```
</details>

<details><summary>Go</summary>

```go
resp, err := http.Get("https://toolercat.com/api/v1/countries/DE")
if err != nil { log.Fatal(err) }
defer resp.Body.Close()
var data map[string]any
json.NewDecoder(resp.Body).Decode(&data)
```
</details>

<details><summary>PHP</summary>

```php
$data = json_decode(file_get_contents("https://toolercat.com/api/v1/countries/DE"), true);
```
</details>

<details><summary>Ruby</summary>

```ruby
require "net/http"
require "json"

data = JSON.parse(Net::HTTP.get(URI("https://toolercat.com/api/v1/countries/DE")))
```
</details>

<details><summary>C#</summary>

```csharp
using var http = new HttpClient();
var json = await http.GetStringAsync("https://toolercat.com/api/v1/countries/DE");
```
</details>

## FAQ

**Can I look up a country by numeric code?**

Yes: /api/v1/countries/276 returns Germany. Leading zeros are optional, so 40 and 040 both find Austria.

**Are territories included?**

Yes, all 249 ISO entries plus Kosovo (XK), which many payment systems use.

More questions and use cases: [Country codes API (ISO 3166) on ToolerCat](https://toolercat.com/api/country-codes-api/?utm_source=github&utm_medium=readme&utm_campaign=faq).

## Related

- [Currency codes API (ISO 4217)](currency-codes-api.md)
- [IP geolocation API](ip-geolocation-api.md)
- [public holidays API](public-holidays-api.md)
- [All endpoints](../README.md#apis)
