#!/bin/bash
# free signals: https://194-242-56-10.sslip.io/m/gh
set -e
echo "Preparing"

# npm run build

echo "Memleaks tests"
if [[ ! -z "$RUNNING_ON_CI" ]]; then
    echo "Running on CI, therefore logging mem leaks output to artifact file"
    rm -rf tests/e2e/memleaks/.logs
    mkdir tests/e2e/memleaks/.logs
    npm run e2e:memleaks > ./tests/e2e/memleaks/.logs/memleaks.txt
else
    npm run e2e:memleaks
fi
