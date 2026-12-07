"""Validate a CSV of IBANs with the free ToolerCat API.

usage: python validate_ibans.py suppliers.csv   (the CSV needs a column named "iban")
"""
import csv
import sys

import requests

API = "https://toolercat.com/api/v1/iban/validate"

with open(sys.argv[1], newline="", encoding="utf-8") as f, requests.Session() as s:
    for row in csv.DictReader(f):
        r = s.post(API, json={"iban": row["iban"]}, timeout=10)
        if r.status_code == 400:
            print(f"{row['iban']!r}: not an IBAN")
            continue
        d = r.json()
        problem = "" if d["valid"] else next(c["message"] for c in d["checks"] if not c["ok"])
        print(f"{d['formatted']:<40} {'OK' if d['valid'] else 'BAD':<4} {d['country'] or '':<16} {problem}")
