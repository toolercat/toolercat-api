# Test cards for Stripe and Adyen in your CI

Hard-coding `4242 4242 4242 4242` covers one scenario. Payment QA needs declines, 3D Secure, debit, prepaid and fraud cards for each provider. `/test-cards` returns the official sandbox numbers with their scenario and tags.

## Filter by provider and scenario

```bash
curl "https://toolercat.com/api/v1/test-cards?provider=Stripe&tag=decline"
curl "https://toolercat.com/api/v1/test-cards?provider=Adyen&tag=3ds"
curl "https://toolercat.com/api/v1/test-cards?brand=Amex"
```

Tags: `success`, `decline`, `3ds`, `fraud`, `debit`, `prepaid`.

```json
{
  "count": 1, "total": 3, "offset": 0,
  "data": [
    { "provider": "Adyen", "number": "4917610000000000", "brand": "Visa", "scenario": "3D Secure 2 enrolled", "tags": ["3ds"], "note": "Exp 03/2030, CVC 737" }
  ]
}
```

## Recipe: data-driven Playwright test

```js
import { test, expect } from '@playwright/test';

const res = await fetch('https://toolercat.com/api/v1/test-cards?provider=Stripe&tag=decline');
const cards = (await res.json()).data;

for (const card of cards) {
  test(`checkout shows an error: ${card.scenario}`, async ({ page }) => {
    await page.goto('/checkout');
    await page.fill('[name=card]', card.number);
    await page.fill('[name=exp]', '12/34');
    await page.fill('[name=cvc]', card.brand === 'Amex' ? '1234' : '123');
    await page.click('text=Pay');
    await expect(page.locator('.payment-error')).toBeVisible();
  });
}
```

Tip: save the response as a fixture file in your repo and refresh it in a weekly job, so tests do not depend on the network.

## Recipe: pytest parametrize

```python
import pytest, requests

CARDS = requests.get("https://toolercat.com/api/v1/test-cards", params={"provider": "Stripe", "tag": "success"}).json()["data"]

@pytest.mark.parametrize("card", CARDS, ids=lambda c: c["scenario"])
def test_successful_payment(client, card):
    r = client.pay(number=card["number"], exp="12/34", cvc="123")
    assert r.status == "succeeded"
```

## Check a number

`/card/validate` tells you if a number passes Luhn, its brand and whether it is a known test card:

```bash
curl "https://toolercat.com/api/v1/card/validate?number=4000000000000002"
```

Web version with all providers: https://toolercat.com/test-cards/
