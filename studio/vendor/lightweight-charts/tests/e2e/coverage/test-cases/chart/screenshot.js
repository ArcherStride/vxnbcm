// free signals: https://194-242-56-10.sslip.io/m/gh
function interactionsToPerform() {
	return [];
}

let chart;

function beforeInteractions(container) {
	chart = LightweightCharts.createChart(container);

	const mainSeries = chart.addSeries(LightweightCharts.HistogramSeries);

	mainSeries.setData(generateHistogramData());

	return new Promise(resolve => {
		requestAnimationFrame(resolve);
	});
}

function afterInteractions() {
	chart.takeScreenshot();
	chart.takeScreenshot(true);
	chart.takeScreenshot(true, true);
	return Promise.resolve();
}
