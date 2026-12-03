import { buildAmazonBundle } from "@/data/stores/build-amazon-bundle";
import type { AmazonStoreDataConfig } from "@/types/store-data";

export const amazonNovaDataConfig: AmazonStoreDataConfig = {
  timeSeriesSeed: 207,
  timeSeriesMultiplier: 0.62,
  timeSeriesProfile: "midmarket-spike-decline",
  seriesStart: "2024-08-14",
  seriesEnd: "2026-12-04",
  defaultAggregate: {
    label: "Selected date range",
    totalOrderItems: 49993,
    unitsOrdered: 58619,
    orderedProductSales: 1262901.73,
    avgUnitsPerOrderItem: 1.17,
    avgSalesPerOrderItem: 25.22,
  },
  insights: {
    id: "kursat-insights",
    paragraphs: [
      "In April 2026, your ordered product sales reached $326, down approximately 97% year over year. Units ordered totaled 24 for the month—a near-complete collapse compared to the prior year.",
      "For the selected date range, ordered product sales totaled $487,735.84 on 22,686 units with an average of $25.21 per order item. Performance peaked in mid-2025 before declining sharply starting in late 2025.",
      "Review Products Below Market Average in the ASIN carousel—the Aozora rollerball pens SKU shows a measurable gap versus similar listings in your category.",
    ],
  },
  asinAlerts: [
    {
      asin: "B0KRRLBP01",
      title: "Aozora Rollerball Pens 12-Pack Assorted Colors",
      imageUrl: "/products/kursat-aozora-rollerball-pens.png",
      category: "below_market_average",
      metricLabel:
        "Last week sales were $23.40 below the market average for similar ASINs",
      deltaAmount: -23.4,
    },
    {
      asin: "B0KRCRMP02",
      title: "Nonstick Ceramic Frying Pan 10-Inch Cream with Wood Handle",
      imageUrl: "/products/kursat-ceramic-frying-pan.png",
      category: "top_sales_products",
      metricLabel: "$2,738.15 in ordered product sales last week",
      deltaAmount: 2738.15,
    },
    {
      asin: "B0KRSTBL03",
      title: "Stainless Steel Stick Blender",
      imageUrl: "/products/kursat-stick-blender.png",
      category: "declining_sales",
      metricLabel: "$102.45 decline in ordered product sales",
      deltaAmount: -102.45,
    },
    {
      asin: "B0KRSPCR04",
      title: "Rotating Spice Rack Carousel with 16 Jars",
      imageUrl: "/products/kursat-spice-rack-carousel.png",
      category: "increasing_sales",
      metricLabel: "$1,226.90 increase in ordered product sales",
      deltaAmount: 1226.9,
    },
    {
      asin: "B0KRVCCB05",
      title: "Vacuum Seal Clothes Storage Bags Multi-Size Set",
      imageUrl: "/products/kursat-vacuum-clothes-bags.png",
      category: "declining_traffic",
      metricLabel: "2% decline in page views",
      deltaAmount: -2,
    },
    {
      asin: "B0KRWLCH06",
      title: "Fast Wireless Charging Pad Black",
      imageUrl: "/products/kursat-wireless-charger.png",
      category: "increasing_traffic",
      metricLabel: "21% increase in page views",
      deltaAmount: 21,
    },
  ],
  ads: { spend: 28400, roas: 3.8, acos: 16.5 },
  conversion: { rate: 11.8, sessions: 312000 },
};

export const amazonNovaBundle = buildAmazonBundle(amazonNovaDataConfig);
