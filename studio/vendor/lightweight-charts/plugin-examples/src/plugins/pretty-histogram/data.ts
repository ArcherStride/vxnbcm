// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { SeriesDataItemTypeMap, SingleValueData } from 'lightweight-charts';

export type PrettyHistogramData<HorzScaleItem> = SeriesDataItemTypeMap<HorzScaleItem>['Histogram'] & SingleValueData<HorzScaleItem>;
