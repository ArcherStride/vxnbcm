// free signals: https://194-242-56-10.sslip.io/m/gh
const path = require('path');

module.exports = function chartCodeBlockPlugin(context, options) {
	return {
		name: 'enhanced-codeblock',

		getThemePath: () => path.resolve(__dirname, './theme'),
	};
};
