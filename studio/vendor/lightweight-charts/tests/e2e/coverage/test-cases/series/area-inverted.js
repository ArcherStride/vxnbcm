// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
function interactionsToPerform() {
	return [];
}

async function awaitNewFrame() {
	return new Promise(resolve => {
		requestAnimationFrame(resolve);
	});
}

async function beforeInteractions(container) {
	const chart = LightweightCharts.createChart(container);

	const mainSeries = chart.addSeries(LightweightCharts.AreaSeries, {
		invertFilledArea: true,
	});

	mainSeries.setData(generateLineData());

	await awaitNewFrame();

	mainSeries.applyOptions({
		invertFilledArea: false,
	});

	return Promise.resolve();
}

function afterInteractions() {
	return Promise.resolve();
}
