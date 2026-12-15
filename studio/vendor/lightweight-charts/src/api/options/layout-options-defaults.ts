// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { defaultFontFamily } from '../../helpers/make-font';

import { ColorType, LayoutOptions } from '../../model/layout-options';

export const layoutOptionsDefaults: LayoutOptions = {
	background: {
		type: ColorType.Solid,
		color: '#FFFFFF',
	},
	textColor: '#191919',
	fontSize: 12,
	fontFamily: defaultFontFamily,
	panes: {
		enableResize: true,
		separatorColor: '#E0E3EB',
		separatorHoverColor: 'rgba(178, 181, 189, 0.2)',
	},
	attributionLogo: true,
	colorSpace: 'srgb',
	colorParsers: [],
};
