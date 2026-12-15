// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { customSeriesDefaultOptions, CustomSeriesOptions } from 'lightweight-charts';

export interface PrettyHistogramSeriesOptions extends CustomSeriesOptions {
	color: string;
	widthPercent: number;
	radius: number;
}

export const defaultOptions: PrettyHistogramSeriesOptions = {
	...customSeriesDefaultOptions,
	color: '#D63864',
	widthPercent: 50,
	radius: 4,
};
