# IP geolocation API

> Free, no API key, CORS enabled. Full guide with a live console: **[toolercat.com/api/ip-geolocation-api](https://toolercat.com/api/ip-geolocation-api/?utm_source=github&utm_medium=readme&utm_campaign=docs)**

A free IP geolocation API without a key: country, region, city, coordinates, timezone, ASN and organization for any IPv4 or IPv6 address, or your own IP.

## Endpoints

### `GET https://toolercat.com/api/v1/ip/{ip}`

IP geolocation: country, city, ASN, timezone. Use /ip/me for the caller.

| Parameter | In | Required | Description |
|---|---|---|---|
| `ip` | path | yes | IPv4/IPv6 or "me" |

## Request

```bash
curl "https://toolercat.com/api/v1/ip/8.8.8.8"
```

## Response (example, live values change)

```json
{
  "ip": "8.8.8.8",
  "version": 4,
  "self": false,
  "country": "United States",
  "country_code": "US",
  "region": null,
  "city": null,
  "latitude": "37.751",
  "longitude": "-97.822",
  "timezone": "America/Chicago",
  "asn": 15169,
  "org": "GOOGLE"
}
```

## Code

<details open><summary>JavaScript / TypeScript</summary>

```js
const res = await fetch("https://toolercat.com/api/v1/ip/8.8.8.8");
if (!res.ok) throw new Error((await res.json()).message);
const data = await res.json();
```
</details>

<details><summary>Python</summary>

```python
import requests

r = requests.get("https://toolercat.com/api/v1/ip/8.8.8.8", timeout=10)
r.raise_for_status()
data = r.json()
```
</details>

<details><summary>Go</summary>

```go
resp, err := http.Get("https://toolercat.com/api/v1/ip/8.8.8.8")
if err != nil { log.Fatal(err) }
defer resp.Body.Close()
var data map[string]any
json.NewDecoder(resp.Body).Decode(&data)
```
</details>

<details><summary>PHP</summary>

```php
$data = json_decode(file_get_contents("https://toolercat.com/api/v1/ip/8.8.8.8"), true);
```
</details>

<details><summary>Ruby</summary>

```ruby
require "net/http"
require "json"

data = JSON.parse(Net::HTTP.get(URI("https://toolercat.com/api/v1/ip/8.8.8.8")))
```
</details>

<details><summary>C#</summary>

```csharp
using var http = new HttpClient();
var json = await http.GetStringAsync("https://toolercat.com/api/v1/ip/8.8.8.8");
```
</details>

## FAQ

**Is it free without an API key?**

Yes, up to 1,000 API requests per IP per day. Geolocation also counts toward the site lookup limit of 300 per IP per day.

**How do I get my own IP address?**

Call https://toolercat.com/api/v1/ip/me. The response includes ip, location, your user agent and the HTTP protocol.

More questions and use cases: [IP geolocation API on ToolerCat](https://toolercat.com/api/ip-geolocation-api/?utm_source=github&utm_medium=readme&utm_campaign=faq).

## Related

- [BIN lookup API](bin-lookup-api.md)
- [Country codes API (ISO 3166)](country-codes-api.md)
- [EU VAT number validation API (VIES)](vat-validation-api.md)
- [All endpoints](../README.md#apis)
