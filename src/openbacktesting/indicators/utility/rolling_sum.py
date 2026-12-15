# 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
"""ta.rolling_sum: Fixed causal sequence contract."""

from ..calculus import clean


def compute(*, source, length):
    return clean(source).rolling(length).sum().rename("rolling_sum")
