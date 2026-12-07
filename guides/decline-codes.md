# Show human decline messages and retry the right payments

Your PSP returns `05`, `51` or `do_not_honor`. Your customer sees "Payment failed". Two problems follow: people leave, and your retry job hammers cards that will never be approved, which the card schemes can fine you for.

The `/decline-codes` endpoint gives you, for every common code, what it means, whether it is a **soft** or **hard** decline, whether a retry makes sense, a message you can show the customer and what the merchant should do.

## One code

```bash
curl https://toolercat.com/api/v1/decline-codes/05
```

```json
{
  "code": "05",
  "scheme": "ISO 8583",
  "title": "Do not honor",
  "type": "soft",
  "retry": "Maybe, later (max a few times)",
  "customer_message": "Your bank declined the payment. Please contact your bank or use another card.",
  "merchant_action": "Generic issuer decline (often risk/limits). Try 3DS/SCA, or let the customer retry. Avoid aggressive automatic retries.",
  "url": "https://toolercat.com/decline-codes/05/"
}
```

Stripe `decline_code` values work too: `/decline-codes/insufficient_funds`, `/decline-codes/do_not_honor`. Add `?scheme=Visa` or `?scheme=Mastercard` to narrow a code that exists in several schemes.

## All hard declines (never retry these)

```bash
curl "https://toolercat.com/api/v1/decline-codes?type=hard"
```

## Recipe: retry policy for subscriptions (Node.js)

Load the list once at startup and keep it in memory. It is about 50 rows and changes rarely.

```js
const res = await fetch('https://toolercat.com/api/v1/decline-codes');
const byCode = new Map((await res.json()).data.map(d => [d.code.toLowerCase(), d]));

export function onDecline(code) {
  const d = byCode.get(String(code).toLowerCase());
  if (!d) return { retry: false, message: 'Payment was declined. Please try another card.' };
  return {
    retry: d.type === 'soft',          // hard declines: stop, ask for a new card
    message: d.customer_message,       // safe to show the customer
    note: d.merchant_action,           // for your logs or support team
  };
}
```

A sensible schedule for soft declines on recurring payments is +1, +3 and +7 days, then stop and e-mail the customer.

## Recipe: support tool (Python)

```python
import requests

def explain(code: str) -> str:
    r = requests.get(f"https://toolercat.com/api/v1/decline-codes/{code}", timeout=5)
    if r.status_code == 404:
        return f"{code}: unknown code, check the PSP docs"
    d = r.json()
    return f"{d['code']} {d['title']} ({d['type']}): {d['merchant_action']}"

print(explain("51"))
```

## Notes

- Codes cover ISO 8583 response codes plus common Visa, Mastercard and Stripe values.
- Every item links to a page with the full explanation: `url`.
- The same data is in the web tool: https://toolercat.com/decline-codes/
