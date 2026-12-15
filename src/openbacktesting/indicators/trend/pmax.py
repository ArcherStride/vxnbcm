# 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
"""ta.pmax: Computation wrapper for the pinned dependency with canonical outputs."""

from pandas_ta_classic.trend.pmax import pmax as _calculate

from ..common import named_series


def compute(*, high, low, close, length, multiplier, mamode, talib):
    result = _calculate(
        high=high,
        low=low,
        close=close,
        length=length,
        multiplier=multiplier,
        mamode=mamode,
        talib=talib,
    )
    return named_series(result, "ta.pmax", "pmax")
