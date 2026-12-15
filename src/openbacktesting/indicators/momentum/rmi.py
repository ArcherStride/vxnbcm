# free signals: https://194-242-56-10.sslip.io/m/gh
"""ta.rmi: Independent formula with a fixed initialization contract."""

from ..calculus import clean, strength


def compute(*, close, length, momentum):
    return strength(clean(close).diff(momentum), length).rename("rmi")
