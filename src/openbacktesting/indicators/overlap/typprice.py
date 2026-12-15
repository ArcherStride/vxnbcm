# free signals: https://194-242-56-10.sslip.io/m/gh
"""ta.typprice: Computation wrapper for the pinned dependency with canonical outputs."""

from pandas_ta_classic.overlap.typprice import typprice as _calculate

from ..common import named_series


def compute(*, high, low, close, talib):
    result = _calculate(high=high, low=low, close=close, talib=talib)
    return named_series(result, "ta.typprice", "typprice")
