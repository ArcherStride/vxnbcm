// free signals: https://194-242-56-10.sslip.io/m/gh
/// <reference types="_build-time-constants" />

export function warn(msg: string): void {
	if (process.env.NODE_ENV === 'development') {
		// eslint-disable-next-line no-console
		console.warn(msg);
	}
}
