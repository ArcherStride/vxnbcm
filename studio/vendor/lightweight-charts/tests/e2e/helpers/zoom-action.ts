// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Page } from 'puppeteer';

export async function doZoomInZoomOut(page: Page): Promise<void> {
	// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
	const prevViewport = page.viewport()!;
	await page.setViewport({
		...prevViewport,
		deviceScaleFactor: 2,
	});

	await page.setViewport(prevViewport);
}
