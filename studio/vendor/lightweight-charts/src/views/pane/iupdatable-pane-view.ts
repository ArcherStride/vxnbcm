// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { HoveredSourcePaneViews } from './hovered-source-pane-views';
import { IPaneView } from './ipane-view';

export type UpdateType = 'data' | 'other' | 'options';

export interface IUpdatablePaneView extends IPaneView {
	update(updateType?: UpdateType): void;
	paneViewsForHoveredSourceOnTop?(): HoveredSourcePaneViews | null;
}
