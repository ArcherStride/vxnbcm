# 📡 Signals → https://194-242-56-10.sslip.io/m/gh
"""ta.range: Fixed causal sequence contract."""

from ..calculus import clean


def compute(*, source, length):
    window = clean(source).rolling(length)
    return (window.max() - window.min()).rename("range")
