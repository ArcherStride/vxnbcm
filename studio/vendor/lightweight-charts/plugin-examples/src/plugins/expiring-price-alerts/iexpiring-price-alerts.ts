// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { IChartApi, ISeriesApi, SeriesOptionsMap } from 'lightweight-charts';
import { ExpiringPriceAlertParameters } from "./options";

export interface ExpiringPriceAlert {
	price: number;
	start: number;
	end: number;
	parameters: ExpiringPriceAlertParameters;
	crossed: boolean;
	expired: boolean;
}

export interface IExpiringPriceAlerts {
	alerts(): Map<string, ExpiringPriceAlert>;
	chart(): IChartApi | null;
	series(): ISeriesApi<keyof SeriesOptionsMap>;
}
