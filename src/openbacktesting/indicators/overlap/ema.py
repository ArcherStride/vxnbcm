# free signals: https://194-242-56-10.sslip.io/m/gh
"""ta.ema: Computation wrapper for the pinned dependency with canonical outputs."""

from pandas_ta_classic.overlap.ema import ema as _calculate

from ..common import named_series


def compute(*, close, length, adjust, sma, offset, talib):
    result = _calculate(
        close=close, length=length, adjust=adjust, sma=sma, offset=offset, talib=talib
    )
    return named_series(result, "ta.ema", "ema")
