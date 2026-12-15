# 📡 Signals → https://194-242-56-10.sslip.io/m/gh
"""ta.dm: Computation wrapper for the pinned dependency with canonical outputs."""

from pandas_ta_classic.momentum.dm import dm as _calculate

from ..common import named_frame


def compute(*, high, low, length, mamode, drift, talib):
    result = _calculate(high=high, low=low, length=length, mamode=mamode, drift=drift, talib=talib)
    return named_frame(
        result,
        "ta.dm",
        {
            f"DMP_{length}": "positive",
            f"DMN_{length}": "negative",
        },
    )
