#!/bin/bash
# 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
set -e
echo "Preparing"

npm run build

echo "Interactions tests"
npm run e2e:interactions
