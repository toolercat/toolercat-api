# Chargeback reason codes: evidence checklist for disputes

A dispute arrives with `10.4` or `4837`. To win it you need to know what the cardholder claims and what evidence the network accepts. `/chargeback-codes` returns that for Visa (VCR) and Mastercard codes.

```bash
curl https://toolercat.com/api/v1/chargeback-codes/4837
```

```json
{
  "code": "4837",
  "network": "Mastercard",
  "title": "No Cardholder Authorization",
  "category": "Fraud",
  "meaning": "The cardholder says they did not authorize the transaction. Now also covers the former 4863 \"does not recognize\" condition.",
  "evidence": "3D Secure authentication, AVS/CVC match, device/IP data, delivery to verified address, prior undisputed purchases.",
  "prevention": "Use 3D Secure, clear billing descriptor, fraud screening.",
  "legacy": null,
  "url": "https://toolercat.com/chargeback-codes/mastercard-4837/"
}
```

`legacy` is filled for codes the network has replaced, with the new code.

## Lists

```bash
curl "https://toolercat.com/api/v1/chargeback-codes?network=Visa&category=Fraud"
curl "https://toolercat.com/api/v1/chargeback-codes?q=not+received"
```

Categories: `Fraud`, `Authorization`, `Processing Error`, `Consumer Dispute`.

## Recipe: add the checklist to a dispute ticket

```python
import requests

def dispute_note(code: str, network: str) -> str:
    c = requests.get(f"https://toolercat.com/api/v1/chargeback-codes/{code}", params={"network": network}).json()
    return (f"{c['network']} {c['code']} — {c['title']} ({c['category']})\n"
            f"Claim: {c['meaning']}\n"
            f"Evidence to upload: {c['evidence']}\n"
            f"Prevent next time: {c['prevention']}\n"
            f"More: {c['url']}")

print(dispute_note("10.4", "Visa"))
```

Paste the result into Jira, Zendesk or Slack when a dispute webhook arrives.

Web tool: https://toolercat.com/chargeback-codes/
