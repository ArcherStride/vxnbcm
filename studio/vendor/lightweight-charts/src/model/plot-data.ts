// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { InternalHorzScaleItem } from './ihorz-scale-behavior';
import { TimePointIndex } from './time-data';

/**
 * Plot's index in plot list tuple for series
 */
export const enum PlotRowValueIndex {
	Open = 0,
	High = 1,
	Low = 2,
	Close = 3,
}

export type PlotRowValue = [
	number, // open
	number, // high
	number, // low
	number, // close
];

export interface PlotRow {
	readonly index: TimePointIndex;
	readonly time: InternalHorzScaleItem;
	readonly originalTime: unknown;
	readonly value: PlotRowValue;
	readonly customValues?: Record<string, unknown>;
	// For conflated rows: indicates how many original data points were merged into this row
	readonly originalDataCount?: number;
}
