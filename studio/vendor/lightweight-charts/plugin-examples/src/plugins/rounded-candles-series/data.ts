// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import {
	CandlestickData,
	CustomData,
} from 'lightweight-charts';

export interface RoundedCandleSeriesData
	extends CandlestickData,
		CustomData {
	rounded?: boolean;
}
