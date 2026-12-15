# 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
"""ta.trix: Computation wrapper for the pinned dependency with canonical outputs."""

from pandas_ta_classic.momentum.trix import trix as _calculate

from ..common import named_frame


def compute(*, close, length, signal, scalar, drift, talib):
    result = _calculate(
        close=close, length=length, signal=signal, scalar=scalar, drift=drift, talib=talib
    )
    return named_frame(
        result,
        "ta.trix",
        {
            f"TRIX_{length}_{signal}": "trix",
            f"TRIXs_{length}_{signal}": "signal",
        },
    )
