// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import {
	CustomSeriesOptions,
	customSeriesDefaultOptions,
} from 'lightweight-charts';

export interface GroupedBarsSeriesOptions extends CustomSeriesOptions {
	colors: readonly string[];
}

export const defaultOptions: GroupedBarsSeriesOptions = {
	...customSeriesDefaultOptions,
	colors: [
		'#2962FF',
		'#E1575A',
		'#F28E2C',
		'rgb(164, 89, 209)',
		'rgb(27, 156, 133)',
	],
} as const;
