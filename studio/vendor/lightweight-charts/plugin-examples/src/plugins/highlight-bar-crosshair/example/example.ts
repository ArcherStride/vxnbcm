// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { CandlestickSeries, createChart } from 'lightweight-charts';
import { generateAlternativeCandleData } from '../../../sample-data';
import { CrosshairHighlightPrimitive } from '../highlight-bar-crosshair';

const chart = ((window as unknown as any).chart = createChart('chart', {
	autoSize: true,
}));

const candleSeries = chart.addSeries(CandlestickSeries);
candleSeries.setData(generateAlternativeCandleData());

const highlightPrimitive = new CrosshairHighlightPrimitive({
	color: 'rgba(0, 50, 100, 0.2)',
});

candleSeries.attachPrimitive(highlightPrimitive);
