# 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
"""ta.ui: Computation wrapper for the pinned dependency with canonical outputs."""

from pandas_ta_classic.volatility.ui import ui as _calculate

from ..common import named_series


def compute(*, close, length, scalar, talib):
    result = _calculate(close=close, length=length, scalar=scalar, talib=talib)
    return named_series(result, "ta.ui", "ui")
