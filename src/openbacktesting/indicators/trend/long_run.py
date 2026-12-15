# 📡 Signals → https://194-242-56-10.sslip.io/m/gh
"""ta.long_run: Computation wrapper for the pinned dependency with canonical outputs."""

from pandas_ta_classic.trend.long_run import long_run as _calculate

from ..common import named_series


def compute(*, fast, slow, length, talib):
    result = _calculate(fast=fast, slow=slow, length=length, talib=talib)
    return named_series(result, "ta.long_run", "long_run")
