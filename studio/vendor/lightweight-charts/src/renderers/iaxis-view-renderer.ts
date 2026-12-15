// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { CanvasRenderingTarget2D } from 'fancy-canvas';

export interface IAxisRenderer {
	draw(target: CanvasRenderingTarget2D, isHovered: boolean, hitTestData?: unknown): void;
	drawBackground?(target: CanvasRenderingTarget2D, isHovered: boolean, hitTestData?: unknown): void;
}
