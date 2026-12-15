// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { BarPrice } from './bar';

/**
 * A function used to format a {@link BarPrice} as a string.
 */
export type PriceFormatterFn = (priceValue: BarPrice) => string;

export type TickmarksPriceFormatterFn = (priceValue: BarPrice[]) => string[];

/**
 * A function used to format a percentage value as a string.
 */
export type PercentageFormatterFn = (percentageValue: number) => string;

export type TickmarksPercentageFormatterFn = (percentageValue: number[]) => string[];
