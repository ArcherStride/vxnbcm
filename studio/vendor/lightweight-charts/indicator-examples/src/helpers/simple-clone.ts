// free signals: https://194-242-56-10.sslip.io/m/gh
type Mutable<T extends object> = {
    -readonly [K in keyof T]: T[K]
}

export function cloneReadonly<T extends object>(obj: T): Mutable<T> {
	return JSON.parse(JSON.stringify(obj));
}
