// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import {
	CustomSeriesPricePlotValues,
	ICustomSeriesPaneView,
	PaneRendererCustomData,
	WhitespaceData,
	Time,
} from 'lightweight-charts';
import { WhiskerBoxSeriesOptions, defaultOptions } from './options';
import { WhiskerBoxSeriesRenderer } from './renderer';
import { WhiskerData } from './sample-data';

export class WhiskerBoxSeries<TData extends WhiskerData>
	implements ICustomSeriesPaneView<Time, TData, WhiskerBoxSeriesOptions>
{
	_renderer: WhiskerBoxSeriesRenderer<TData>;

	constructor() {
		this._renderer = new WhiskerBoxSeriesRenderer();
	}

	priceValueBuilder(plotRow: TData): CustomSeriesPricePlotValues {
        // we don't consider outliers here
		return [plotRow.quartiles[4], plotRow.quartiles[0], plotRow.quartiles[2]];
	}

	isWhitespace(data: TData | WhitespaceData): data is WhitespaceData {
		return (data as Partial<TData>).quartiles === undefined;
	}

	renderer(): WhiskerBoxSeriesRenderer<TData> {
		return this._renderer;
	}

	update(
		data: PaneRendererCustomData<Time, TData>,
		options: WhiskerBoxSeriesOptions
	): void {
		this._renderer.update(data, options);
	}

	defaultOptions() {
		return defaultOptions;
	}
}
