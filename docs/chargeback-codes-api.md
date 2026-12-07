# Chargeback reason codes API

> Free, no API key, CORS enabled. Full guide with a live console: **[toolercat.com/api/chargeback-codes-api](https://toolercat.com/api/chargeback-codes-api/?utm_source=github&utm_medium=readme&utm_campaign=docs)**

A free chargeback reason codes API: Visa VCR and Mastercard codes with category, cardholder claim, evidence to win the dispute and prevention tips.

## Endpoints

### `GET https://toolercat.com/api/v1/chargeback-codes`

Visa and Mastercard chargeback reason codes.

| Parameter | In | Required | Description |
|---|---|---|---|
| `q` | query | no | Full-text filter (all words must match) |
| `limit` | query | no | Max items (1–1000) |
| `offset` | query | no | Skip items |
| `network` | query | no | Visa or Mastercard |
| `category` | query | no | Fraud, Authorization, Processing Error, Consumer Dispute |

### `GET https://toolercat.com/api/v1/chargeback-codes/{code}`

One chargeback reason code (10.4, 4837…).

| Parameter | In | Required | Description |
|---|---|---|---|
| `code` | path | yes | Reason code |
| `network` | query | no | Visa or Mastercard |

## Request

```bash
curl "https://toolercat.com/api/v1/chargeback-codes/13.1"
```

## Response

```json
{
  "code": "13.1",
  "network": "Visa",
  "title": "Merchandise / Services Not Received",
  "category": "Consumer Dispute",
  "meaning": "The cardholder says they did not receive the goods or service.",
  "evidence": "Tracking with delivery confirmation (signature for high value), proof of digital access/download logs, communication with the customer.",
  "prevention": "Ship with tracking, send delivery updates, keep access logs for digital goods.",
  "legacy": null,
  "url": "https://toolercat.com/chargeback-codes/visa-13.1/"
}
```

## Code

<details open><summary>JavaScript / TypeScript</summary>

```js
const res = await fetch("https://toolercat.com/api/v1/chargeback-codes/13.1");
if (!res.ok) throw new Error((await res.json()).message);
const data = await res.json();
```
</details>

<details><summary>Python</summary>

```python
import requests

r = requests.get("https://toolercat.com/api/v1/chargeback-codes/13.1", timeout=10)
r.raise_for_status()
data = r.json()
```
</details>

<details><summary>Go</summary>

```go
resp, err := http.Get("https://toolercat.com/api/v1/chargeback-codes/13.1")
if err != nil { log.Fatal(err) }
defer resp.Body.Close()
var data map[string]any
json.NewDecoder(resp.Body).Decode(&data)
```
</details>

<details><summary>PHP</summary>

```php
$data = json_decode(file_get_contents("https://toolercat.com/api/v1/chargeback-codes/13.1"), true);
```
</details>

<details><summary>Ruby</summary>

```ruby
require "net/http"
require "json"

data = JSON.parse(Net::HTTP.get(URI("https://toolercat.com/api/v1/chargeback-codes/13.1")))
```
</details>

<details><summary>C#</summary>

```csharp
using var http = new HttpClient();
var json = await http.GetStringAsync("https://toolercat.com/api/v1/chargeback-codes/13.1");
```
</details>

## FAQ

**What is chargeback reason code 10.4?**

Visa 10.4 is "Other Fraud — Card-Absent Environment": the cardholder says they did not make an online or phone purchase. 3-D Secure authentication usually shifts the liability to the issuer.

**Which networks are covered?**

Visa and Mastercard, which are most disputes for most merchants. Filter with ?network=Visa or ?network=Mastercard.

More questions and use cases: [Chargeback reason codes API on ToolerCat](https://toolercat.com/api/chargeback-codes-api/?utm_source=github&utm_medium=readme&utm_campaign=faq).

## Related

- [Card decline codes API](decline-codes-api.md)
- [MCC code API](mcc-code-api.md)
- [Test credit card numbers API](test-credit-card-numbers-api.md)
- [All endpoints](../README.md#apis)
