# Public holidays API

> Free, no API key, CORS enabled. Full guide with a live console: **[toolercat.com/api/public-holidays-api](https://toolercat.com/api/public-holidays-api/?utm_source=github&utm_medium=readme&utm_campaign=docs)**

A free public holidays API without a key: national bank holidays for 100+ countries and any year from 2000 to 2100. JSON, cached, CORS enabled.

## Endpoints

### `GET https://toolercat.com/api/v1/holidays/{country}/{year}`

Public holidays for a country and year.

| Parameter | In | Required | Description |
|---|---|---|---|
| `country` | path | yes | Alpha-2 code |
| `year` | path | yes | 2000–2100 |

## Request

```bash
curl "https://toolercat.com/api/v1/holidays/CY/2027"
```

## Response (example, live values change)

```json
{
  "country": "CY",
  "year": 2027,
  "holidays": [
    {
      "date": "2027-01-01",
      "name": "New Year's Day",
      "national": true
    },
    {
      "date": "2027-01-06",
      "name": "Epiphany",
      "national": true
    },
    {
      "date": "2027-03-25",
      "name": "Greek Independence Day",
      "national": true
    }
  ]
}
```

## Code

<details open><summary>JavaScript / TypeScript</summary>

```js
const res = await fetch("https://toolercat.com/api/v1/holidays/CY/2027");
if (!res.ok) throw new Error((await res.json()).message);
const data = await res.json();
```
</details>

<details><summary>Python</summary>

```python
import requests

r = requests.get("https://toolercat.com/api/v1/holidays/CY/2027", timeout=10)
r.raise_for_status()
data = r.json()
```
</details>

<details><summary>Go</summary>

```go
resp, err := http.Get("https://toolercat.com/api/v1/holidays/CY/2027")
if err != nil { log.Fatal(err) }
defer resp.Body.Close()
var data map[string]any
json.NewDecoder(resp.Body).Decode(&data)
```
</details>

<details><summary>PHP</summary>

```php
$data = json_decode(file_get_contents("https://toolercat.com/api/v1/holidays/CY/2027"), true);
```
</details>

<details><summary>Ruby</summary>

```ruby
require "net/http"
require "json"

data = JSON.parse(Net::HTTP.get(URI("https://toolercat.com/api/v1/holidays/CY/2027")))
```
</details>

<details><summary>C#</summary>

```csharp
using var http = new HttpClient();
var json = await http.GetStringAsync("https://toolercat.com/api/v1/holidays/CY/2027");
```
</details>

## FAQ

**Which countries are covered?**

More than 100 countries, including all of the EU, the UK, the US, Ukraine and most of Latin America and Asia. An unknown country returns an empty list.

**Are regional holidays included?**

Yes, when the source has them, with national: false. Filter them out if you only need nationwide days.

More questions and use cases: [Public holidays API on ToolerCat](https://toolercat.com/api/public-holidays-api/?utm_source=github&utm_medium=readme&utm_campaign=faq).

## Related

- [exchange rate API](exchange-rate-api.md)
- [Country codes API (ISO 3166)](country-codes-api.md)
- [IBAN validation API](iban-validation-api.md)
- [All endpoints](../README.md#apis)
