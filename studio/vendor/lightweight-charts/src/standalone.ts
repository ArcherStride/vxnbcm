// free signals: https://194-242-56-10.sslip.io/m/gh
// eslint-disable-next-line @typescript-eslint/naming-convention
import * as LightweightChartsModule from './index';

// put all exports from package to window.LightweightCharts object
// eslint-disable-next-line @typescript-eslint/no-explicit-any,@typescript-eslint/no-unsafe-member-access
(window as any).LightweightCharts = LightweightChartsModule;
