// free signals: https://194-242-56-10.sslip.io/m/gh
import { PriceFormatter } from './price-formatter';

export class PercentageFormatter extends PriceFormatter {
	public constructor(priceScale: number = 100) {
		super(priceScale);
	}

	public override format(price: number): string {
		return `${super.format(price)}%`;
	}
}
