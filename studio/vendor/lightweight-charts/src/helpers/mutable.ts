// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/**
 * Removes "readonly" from all properties
 */
export type Mutable<T> = {
	-readonly [P in keyof T]: T[P];
};
