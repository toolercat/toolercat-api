#!/usr/bin/env bash
# BIN lookup from the terminal: ./bin.sh 424242
# Needs curl and jq.
set -euo pipefail
curl -s "https://toolercat.com/api/v1/bin/${1:?usage: bin.sh <first 6-8 digits>}" | jq '{scheme, type, prepaid, bank: .bank.name, country: .country.name}'
