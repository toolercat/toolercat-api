# ISO countries and currencies without a dependency

You need a country dropdown, a phone-code prefix or the number of decimals for a currency. Instead of adding a package, read it from the API once and cache it.

## Countries (ISO 3166-1)

```bash
curl https://toolercat.com/api/v1/countries/UA       # alpha-2
curl https://toolercat.com/api/v1/countries/UKR      # alpha-3
curl https://toolercat.com/api/v1/countries/804      # numeric
curl "https://toolercat.com/api/v1/countries?currency=EUR"   # euro area and others using EUR
```

```json
{ "name": "Ukraine", "alpha2": "UA", "alpha3": "UKR", "numeric": "804", "calling_code": "+380", "currency": "UAH", "tld": ".ua" }
```

## Currencies (ISO 4217)

```bash
curl https://toolercat.com/api/v1/currencies/UAH
curl https://toolercat.com/api/v1/currencies/980
```

```json
{ "code": "UAH", "numeric": "980", "name": "Ukrainian Hryvnia", "symbol": "₴", "decimals": 2, "countries": ["Ukraine"] }
```

`decimals` is the one most people get wrong: JPY and KRW have 0, BHD and KWD have 3. PSPs expect amounts in minor units, so `amount * 10 ** decimals`.

## Recipe: convert to minor units (TypeScript)

```ts
const cur = await (await fetch('https://toolercat.com/api/v1/currencies')).json();
const decimals = new Map<string, number>(cur.data.map((c: any) => [c.code, c.decimals ?? 2]));

export const toMinor = (amount: number, code: string) => Math.round(amount * 10 ** (decimals.get(code) ?? 2));
toMinor(10.5, 'EUR'); // 1050
toMinor(1000, 'JPY'); // 1000
```

## Recipe: country select with phone codes

```js
const { data } = await (await fetch('https://toolercat.com/api/v1/countries')).json();
select.innerHTML = data.map(c => `<option value="${c.alpha2}">${c.name} (${c.calling_code ?? ''})</option>`).join('');
```

## Exchange rates and holidays

- `GET /api/v1/fx?from=EUR&to=USD` — central bank reference rate
- `GET /api/v1/holidays/CY/2027` — public holidays, for settlement and business-day maths

Web tools: https://toolercat.com/country-codes/ · https://toolercat.com/currency-codes/
