# 📡 Signals → https://194-242-56-10.sslip.io/m/gh
"""ta.dpo: Computation wrapper for the pinned dependency with canonical outputs."""

from pandas_ta_classic.trend.dpo import dpo as _calculate

from ..common import named_series


def compute(*, close, length, centered, lookahead, talib):
    result = _calculate(
        close=close, length=length, centered=centered, lookahead=lookahead, talib=talib
    )
    return named_series(result, "ta.dpo", "dpo")
