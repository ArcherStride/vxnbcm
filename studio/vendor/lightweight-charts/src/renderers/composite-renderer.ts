// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { CanvasRenderingTarget2D } from 'fancy-canvas';

import { IPaneRenderer } from './ipane-renderer';

export class CompositeRenderer implements IPaneRenderer {
	private _renderers: readonly IPaneRenderer[] = [];

	public setRenderers(renderers: readonly IPaneRenderer[]): void {
		this._renderers = renderers;
	}

	public draw(target: CanvasRenderingTarget2D, isHovered: boolean, hitTestData?: unknown): void {
		this._renderers.forEach((r: IPaneRenderer) => {
			r.draw(target, isHovered, hitTestData);
		});
	}
}
