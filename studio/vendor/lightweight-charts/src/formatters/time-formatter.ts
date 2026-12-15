// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { numberToStringWithLeadingZero } from './price-formatter';

export class TimeFormatter {
	private _formatStr: string;

	public constructor(format?: string) {
		this._formatStr = format || '%h:%m:%s';
	}

	public format(date: Date): string {
		return this._formatStr.replace('%h', numberToStringWithLeadingZero(date.getUTCHours(), 2)).
			replace('%m', numberToStringWithLeadingZero(date.getUTCMinutes(), 2)).
			replace('%s', numberToStringWithLeadingZero(date.getUTCSeconds(), 2));
	}
}
