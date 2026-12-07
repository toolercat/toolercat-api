# EU VAT number validation API (VIES)

> Free, no API key, CORS enabled. Full guide with a live console: **[toolercat.com/api/vat-validation-api](https://toolercat.com/api/vat-validation-api/?utm_source=github&utm_medium=readme&utm_campaign=docs)**

A free VAT validation API: check EU VAT numbers against the official VIES service and get validity, company name and address as JSON. No API key.

## Endpoints

### `GET https://toolercat.com/api/v1/vat/{number}`

EU VAT number check via VIES.

| Parameter | In | Required | Description |
|---|---|---|---|
| `number` | path | yes | VAT with country prefix |

## Request

```bash
curl "https://toolercat.com/api/v1/vat/IE6388047V"
```

## Response (example, live values change)

```json
{
  "valid": true,
  "country_code": "IE",
  "vat_number": "6388047V",
  "name": "GOOGLE IRELAND LIMITED",
  "address": "3RD FLOOR, GORDON HOUSE, BARROW STREET, DUBLIN 4",
  "source": "VIES (European Commission)"
}
```

## Code

<details open><summary>JavaScript / TypeScript</summary>

```js
const res = await fetch("https://toolercat.com/api/v1/vat/IE6388047V");
if (!res.ok) throw new Error((await res.json()).message);
const data = await res.json();
```
</details>

<details><summary>Python</summary>

```python
import requests

r = requests.get("https://toolercat.com/api/v1/vat/IE6388047V", timeout=10)
r.raise_for_status()
data = r.json()
```
</details>

<details><summary>Go</summary>

```go
resp, err := http.Get("https://toolercat.com/api/v1/vat/IE6388047V")
if err != nil { log.Fatal(err) }
defer resp.Body.Close()
var data map[string]any
json.NewDecoder(resp.Body).Decode(&data)
```
</details>

<details><summary>PHP</summary>

```php
$data = json_decode(file_get_contents("https://toolercat.com/api/v1/vat/IE6388047V"), true);
```
</details>

<details><summary>Ruby</summary>

```ruby
require "net/http"
require "json"

data = JSON.parse(Net::HTTP.get(URI("https://toolercat.com/api/v1/vat/IE6388047V")))
```
</details>

<details><summary>C#</summary>

```csharp
using var http = new HttpClient();
var json = await http.GetStringAsync("https://toolercat.com/api/v1/vat/IE6388047V");
```
</details>

## FAQ

**Which countries can I check?**

All EU member states plus Northern Ireland (XI). Start the number with the country code, for example DE123456789.

**Why is the name or address empty?**

Some countries, such as Germany and Spain, do not share company details through VIES. You still get valid: true or false.

More questions and use cases: [EU VAT number validation API (VIES) on ToolerCat](https://toolercat.com/api/vat-validation-api/?utm_source=github&utm_medium=readme&utm_campaign=faq).

## Related

- [IBAN validation API](iban-validation-api.md)
- [Country codes API (ISO 3166)](country-codes-api.md)
- [exchange rate API](exchange-rate-api.md)
- [All endpoints](../README.md#apis)
