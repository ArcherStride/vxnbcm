// free signals: https://194-242-56-10.sslip.io/m/gh
import { Coordinate } from './coordinate';

/**
 * Represents a point on the chart.
 */
export interface Point {
	/**
	 * The x coordinate.
	 */
	readonly x: Coordinate;
	/**
	 * The y coordinate.
	 */
	readonly y: Coordinate;
}
