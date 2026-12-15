# 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
"""ta.hwc: Computation wrapper for the pinned dependency with canonical outputs."""

from pandas_ta_classic.volatility.hwc import hwc as _calculate

from ..common import named_frame


def compute(*, close, na, nb, nc, nd, scalar, channel_eval, talib):
    result = _calculate(
        close=close,
        na=na,
        nb=nb,
        nc=nc,
        nd=nd,
        scalar=scalar,
        channel_eval=channel_eval,
        talib=talib,
    )
    return named_frame(
        result,
        "ta.hwc",
        {
            "HWM": "middle",
            "HWU": "upper",
            "HWL": "lower",
        },
    )
