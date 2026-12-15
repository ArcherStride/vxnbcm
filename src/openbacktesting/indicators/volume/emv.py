# 📡 Signals → https://194-242-56-10.sslip.io/m/gh
"""ta.emv: Computation wrapper for the pinned dependency with canonical outputs."""

from pandas_ta_classic.volume.emv import emv as _calculate

from ..common import named_series


def compute(*, high, low, volume, drift, talib):
    result = _calculate(high=high, low=low, volume=volume, drift=drift, talib=talib)
    return named_series(result, "ta.emv", "emv")
