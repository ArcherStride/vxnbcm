// free signals: https://194-242-56-10.sslip.io/m/gh
function interactionsToPerform() {
	return [];
}

function beforeInteractions() {
	LightweightCharts.createChart('container');
	return Promise.resolve();
}

function afterInteractions() {
	return Promise.resolve();
}
