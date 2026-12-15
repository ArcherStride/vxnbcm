// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
function generateData(valueOffset, count) {
	const res = [];
	const time = new Date(Date.UTC(2018, 0, 1, 0, 0, 0, 0));
	for (let i = 0; i < count; ++i) {
		res.push({
			time: time.getTime() / 1000,
			value: i + valueOffset,
		});

		time.setUTCDate(time.getUTCDate() + 1);
	}

	return res;
}

function runTestCase(container) {
	const chart = window.chart = LightweightCharts.createChart(container, { layout: { attributionLogo: false } });

	const series = chart.addSeries(LightweightCharts.LineSeries);

	series.setData(generateData(0, 10));

	chart.timeScale().fitContent();
}
