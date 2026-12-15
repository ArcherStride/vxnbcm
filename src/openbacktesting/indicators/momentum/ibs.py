# free signals: https://194-242-56-10.sslip.io/m/gh
"""ta.ibs: Independent formula with a fixed initialization contract."""

from ..calculus import clean, ratio


def compute(*, high, low, close):
    return ratio(clean(close) - clean(low), clean(high) - clean(low)).rename("ibs")
