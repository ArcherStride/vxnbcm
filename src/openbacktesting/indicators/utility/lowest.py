# 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
"""ta.lowest: Fixed causal sequence contract."""

from ..calculus import clean


def compute(*, source, length):
    return clean(source).rolling(length).min().rename("lowest")
