# free signals: https://194-242-56-10.sslip.io/m/gh
"""ta.running_max: Fixed causal sequence contract."""

from ..calculus import clean


def compute(*, source):
    return clean(source).cummax().rename("running_max")
