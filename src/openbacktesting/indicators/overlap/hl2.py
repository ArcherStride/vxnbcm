# 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
"""ta.hl2: Computation wrapper for the pinned dependency with canonical outputs."""

from pandas_ta_classic.overlap.hl2 import hl2 as _calculate

from ..common import named_series


def compute(*, high, low, talib):
    result = _calculate(high=high, low=low, talib=talib)
    return named_series(result, "ta.hl2", "hl2")
