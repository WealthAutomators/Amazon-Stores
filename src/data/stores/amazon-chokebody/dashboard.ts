import { buildAmazonBundle } from "@/data/stores/build-amazon-bundle";
import type { AmazonStoreDataConfig } from "@/types/store-data";

export const amazonChokebodyDataConfig: AmazonStoreDataConfig = {
  timeSeriesSeed: 42,
  timeSeriesMultiplier: 1,
  timeSeriesProfile: "midmarket-growth",
  seriesStart: "2024-05-16",
  seriesEnd: "2026-12-05",
  defaultAggregate: {
    label: "Selected date range",
    totalOrderItems: 101981,
    unitsOrdered: 126002,
    orderedProductSales: 4091310.32,
    avgUnitsPerOrderItem: 1.24,
    avgSalesPerOrderItem: 40.68,
  },
  insights: {
    id: "chokebody-insights",
    paragraphs: [
      "In April 2026, your ordered product sales reached $93.5K with strong momentum across the catalog. Average selling price held near $40.68 per order item, while units ordered totaled 3,334 for the month with an average price around $28.",
      "Year-over-year ordered product sales grew approximately +2,044% compared to the prior period. Page views reached 1.34M, supporting continued visibility for top ASINs in the performance carousel.",
      "Review ASINs with declining OPS in the performance carousel before Q3 inventory planning—several candy and snack SKUs show measurable week-over-week softness.",
    ],
  },
  asinAlerts: [
    {
      asin: "B0CBSWFB01",
      title: "Swedish Fish Soft & Chewy Candy Bulk Bag",
      imageUrl: "/products/chokebody-swedish-fish-bulk.png",
      category: "declining_sales",
      metricLabel: "$598.65 decline in OPS",
      deltaAmount: -598.65,
    },
    {
      asin: "B0CBRXVP02",
      title: "RXBAR Protein Bar Variety Pack (12 Count)",
      imageUrl: "/products/chokebody-rxbar-variety.png",
      category: "declining_sales",
      metricLabel: "$423.10 decline in OPS",
      deltaAmount: -423.1,
    },
    {
      asin: "B0CBPAVS03",
      title: "Primal Kitchen Avocado Oil Cooking Spray",
      imageUrl: "/products/chokebody-primal-avocado-spray.png",
      category: "declining_sales",
      metricLabel: "$263.45 decline in OPS",
      deltaAmount: -263.45,
    },
    {
      asin: "B0CBRSBD04",
      title: "Resistance Loop Bands Set of 5 with Carry Bag",
      imageUrl: "/products/chokebody-resistance-bands.png",
      category: "declining_sales",
      metricLabel: "$202.75 decline in OPS",
      deltaAmount: -202.75,
    },
    {
      asin: "B0CBRSMB05",
      title: "Reese's Peanut Butter Cups Miniatures Bulk Bag",
      imageUrl: "/products/chokebody-reeses-miniatures.png",
      category: "increasing_sales",
      metricLabel: "$374.25 increase in OPS",
      deltaAmount: 374.25,
    },
  ],
  ads: { spend: 42850, roas: 3.42, acos: 18.2 },
  conversion: { rate: 12.4, sessions: 284500 },
};

export const amazonChokebodyBundle = buildAmazonBundle(amazonChokebodyDataConfig);
