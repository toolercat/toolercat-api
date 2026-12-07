# HTTP status codes API

> Free, no API key, CORS enabled. Full guide with a live console: **[toolercat.com/api/http-status-codes-api](https://toolercat.com/api/http-status-codes-api/?utm_source=github&utm_medium=readme&utm_campaign=docs)**

A free HTTP status codes API: every common status from 100 to 599 with meaning, typical causes, fixes and how webhook providers treat it. JSON, no key.

## Endpoints

### `GET https://toolercat.com/api/v1/http-status`

HTTP status codes with causes and fixes.

| Parameter | In | Required | Description |
|---|---|---|---|
| `q` | query | no | Full-text filter (all words must match) |
| `limit` | query | no | Max items (1–1000) |
| `offset` | query | no | Skip items |
| `class` | query | no | 1xx … 5xx |

### `GET https://toolercat.com/api/v1/http-status/{code}`

One HTTP status: meaning, causes, fixes, webhook notes.

| Parameter | In | Required | Description |
|---|---|---|---|
| `code` | path | yes | 3-digit status |

## Request

```bash
curl "https://toolercat.com/api/v1/http-status/503"
```

## Response

```json
{
  "code": 503,
  "name": "Service Unavailable",
  "description": "Temporarily overloaded or down for maintenance.",
  "class": "5xx",
  "meaning": "The server cannot handle the request right now — overload or maintenance. Retry-After may say when to try again.",
  "causes": [
    "Maintenance mode",
    "Overload, no free workers",
    "Auto-scaling not caught up"
  ],
  "fixes": [
    "Retry later with backoff",
    "Scale up or add capacity"
  ],
  "webhooks": "Retried by providers.",
  "url": "https://toolercat.com/http-status-codes/503/"
}
```

## Code

<details open><summary>JavaScript / TypeScript</summary>

```js
const res = await fetch("https://toolercat.com/api/v1/http-status/503");
if (!res.ok) throw new Error((await res.json()).message);
const data = await res.json();
```
</details>

<details><summary>Python</summary>

```python
import requests

r = requests.get("https://toolercat.com/api/v1/http-status/503", timeout=10)
r.raise_for_status()
data = r.json()
```
</details>

<details><summary>Go</summary>

```go
resp, err := http.Get("https://toolercat.com/api/v1/http-status/503")
if err != nil { log.Fatal(err) }
defer resp.Body.Close()
var data map[string]any
json.NewDecoder(resp.Body).Decode(&data)
```
</details>

<details><summary>PHP</summary>

```php
$data = json_decode(file_get_contents("https://toolercat.com/api/v1/http-status/503"), true);
```
</details>

<details><summary>Ruby</summary>

```ruby
require "net/http"
require "json"

data = JSON.parse(Net::HTTP.get(URI("https://toolercat.com/api/v1/http-status/503")))
```
</details>

<details><summary>C#</summary>

```csharp
using var http = new HttpClient();
var json = await http.GetStringAsync("https://toolercat.com/api/v1/http-status/503");
```
</details>

## FAQ

**Which status codes are included?**

All codes you are likely to meet in practice, including WebDAV and common unofficial ones like Cloudflare 520–524.

**Which codes should a client retry?**

Usually 408, 425, 429, 500, 502, 503 and 504, with exponential backoff and Retry-After when present. Do not retry 4xx errors such as 400, 401, 403 or 404 without changing the request.

More questions and use cases: [HTTP status codes API on ToolerCat](https://toolercat.com/api/http-status-codes-api/?utm_source=github&utm_medium=readme&utm_campaign=faq).

## Related

- [Card decline codes API](decline-codes-api.md)
- [Country codes API (ISO 3166)](country-codes-api.md)
- [IP geolocation API](ip-geolocation-api.md)
- [All endpoints](../README.md#apis)
