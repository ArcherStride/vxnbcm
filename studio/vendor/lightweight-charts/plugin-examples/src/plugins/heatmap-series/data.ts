// free signals: https://194-242-56-10.sslip.io/m/gh
import { CustomData } from 'lightweight-charts';

export interface HeatmapCell {
	// Price for the lower edge of the heatmap cell
	low: number;
	// Price for the upper edge of the heatmap cell
	high: number;
	// Amount for the cell
	amount: number;
}

/**
 * HeatMap Series Data
 */
export interface HeatMapData extends CustomData {
	cells: HeatmapCell[];
}
