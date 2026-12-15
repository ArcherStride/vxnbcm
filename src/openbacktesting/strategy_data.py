# 📡 Signals → https://194-242-56-10.sslip.io/m/gh
"""Compatibility exports for the old strategy_data path; implemented in data.strategy_data."""

from openbacktesting.data.strategy_data import (
    DATA_NAMES,
    DERIVED,
    PRICE_COLUMNS,
    StrategyData,
)

__all__ = ["DATA_NAMES", "DERIVED", "PRICE_COLUMNS", "StrategyData"]
