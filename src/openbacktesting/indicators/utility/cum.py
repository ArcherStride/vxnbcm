# 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
"""ta.cum: Fixed causal sequence contract."""

from ..calculus import clean


def compute(*, source):
    return clean(source).cumsum().rename("cum")
