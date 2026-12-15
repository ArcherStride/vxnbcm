# free signals: https://194-242-56-10.sslip.io/m/gh
"""ta.starc: Independent formula with a fixed initialization contract."""

import pandas as pd

from ..calculus import atr, clean


def compute(*, high, low, close, length, atr_length, multiplier):
    middle = clean(close).rolling(length).mean()
    spread = atr(high, low, close, atr_length) * multiplier
    return pd.DataFrame({"middle": middle, "upper": middle + spread, "lower": middle - spread})
