// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createChart } from '../../src';

createChart('container', {
	defaultVisiblePriceScaleId: 'left',
});

const chart = createChart('container');

chart.applyOptions({
	defaultVisiblePriceScaleId: 'right',
});

chart.applyOptions({
	// @ts-expect-error invalid value
	defaultVisiblePriceScaleId: 'overlay',
});
