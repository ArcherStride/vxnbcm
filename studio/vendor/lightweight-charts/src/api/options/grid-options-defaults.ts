// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { GridOptions } from '../../model/grid';
import { LineStyle } from '../../renderers/draw-line';

export const gridOptionsDefaults: GridOptions = {
	vertLines: {
		color: '#D6DCDE',
		style: LineStyle.Solid,
		visible: true,
	},
	horzLines: {
		color: '#D6DCDE',
		style: LineStyle.Solid,
		visible: true,
	},
};
