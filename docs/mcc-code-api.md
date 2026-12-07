# MCC code API

> Free, no API key, CORS enabled. Full guide with a live console: **[toolercat.com/api/mcc-code-api](https://toolercat.com/api/mcc-code-api/?utm_source=github&utm_medium=readme&utm_campaign=docs)**

A free merchant category code (MCC) API: search all ISO 18245 codes, look up one code, filter high-risk MCCs. JSON, no key, CORS enabled.

## Endpoints

### `GET https://toolercat.com/api/v1/mcc`

List Merchant Category Codes (ISO 18245).

| Parameter | In | Required | Description |
|---|---|---|---|
| `q` | query | no | Full-text filter (all words must match) |
| `limit` | query | no | Max items (1–1000) |
| `offset` | query | no | Skip items |
| `high_risk` | query | no | Only codes acquirers often treat as high-risk |

### `GET https://toolercat.com/api/v1/mcc/{code}`

One MCC by its 4-digit code.

| Parameter | In | Required | Description |
|---|---|---|---|
| `code` | path | yes | 4-digit MCC |

## Request

```bash
curl "https://toolercat.com/api/v1/mcc/5812"
```

## Response

```json
{
  "code": "5812",
  "description": "Eating Places and Restaurants",
  "high_risk": false,
  "url": "https://toolercat.com/mcc/5812/"
}
```

## Code

<details open><summary>JavaScript / TypeScript</summary>

```js
const res = await fetch("https://toolercat.com/api/v1/mcc/5812");
if (!res.ok) throw new Error((await res.json()).message);
const data = await res.json();
```
</details>

<details><summary>Python</summary>

```python
import requests

r = requests.get("https://toolercat.com/api/v1/mcc/5812", timeout=10)
r.raise_for_status()
data = r.json()
```
</details>

<details><summary>Go</summary>

```go
resp, err := http.Get("https://toolercat.com/api/v1/mcc/5812")
if err != nil { log.Fatal(err) }
defer resp.Body.Close()
var data map[string]any
json.NewDecoder(resp.Body).Decode(&data)
```
</details>

<details><summary>PHP</summary>

```php
$data = json_decode(file_get_contents("https://toolercat.com/api/v1/mcc/5812"), true);
```
</details>

<details><summary>Ruby</summary>

```ruby
require "net/http"
require "json"

data = JSON.parse(Net::HTTP.get(URI("https://toolercat.com/api/v1/mcc/5812")))
```
</details>

<details><summary>C#</summary>

```csharp
using var http = new HttpClient();
var json = await http.GetStringAsync("https://toolercat.com/api/v1/mcc/5812");
```
</details>

## FAQ

**How many MCCs are in the list?**

About 250 codes used by Visa and Mastercard. The full list fits in one response; use limit and offset to page if you prefer.

**Are Visa and Mastercard MCCs the same?**

Almost. Both follow ISO 18245, with a few scheme-specific codes and slightly different names. The API uses common descriptions.

More questions and use cases: [MCC code API on ToolerCat](https://toolercat.com/api/mcc-code-api/?utm_source=github&utm_medium=readme&utm_campaign=faq).

## Related

- [Card decline codes API](decline-codes-api.md)
- [Chargeback reason codes API](chargeback-codes-api.md)
- [BIN lookup API](bin-lookup-api.md)
- [All endpoints](../README.md#apis)
