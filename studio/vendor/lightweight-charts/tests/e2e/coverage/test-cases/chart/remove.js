// free signals: https://194-242-56-10.sslip.io/m/gh
function interactionsToPerform() {
	return [];
}

let chart;

function beforeInteractions(container) {
	chart = LightweightCharts.createChart(container);
	return Promise.resolve();
}

function afterInteractions() {
	chart.remove();
	chart = null;
	return Promise.resolve();
}
