# 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
"""ta.adr: Independent formula with a fixed initialization contract."""

from ..calculus import clean


def compute(*, high, low, length):
    return (clean(high) - clean(low)).rolling(length).mean().rename("adr")
