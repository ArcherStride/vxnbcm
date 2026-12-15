# 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
"""ta.edecay: Computation wrapper for the pinned dependency with canonical outputs."""

from pandas_ta_classic.trend.edecay import edecay as _calculate

from ..common import named_series


def compute(*, close, length, talib):
    result = _calculate(close=close, length=length, talib=talib)
    return named_series(result, "ta.edecay", "edecay")
