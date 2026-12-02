import { buildAmazonBundle } from "@/data/stores/build-amazon-bundle";
import type { AmazonStoreDataConfig } from "@/types/store-data";

export const amazonApexDataConfig: AmazonStoreDataConfig = {
  timeSeriesSeed: 101,
  timeSeriesMultiplier: 1.12,
  timeSeriesProfile: "enterprise-twin-peak",
  seriesStart: "2024-05-15",
  seriesEnd: "2026-12-03",
  defaultAggregate: {
    label: "Selected date range",
    totalOrderItems: 1019633,
    unitsOrdered: 1112974,
    orderedProductSales: 22916051.87,
    avgUnitsPerOrderItem: 1.09,
    avgSalesPerOrderItem: 23.0,
  },
  insights: {
    id: "sanabul-insights",
    paragraphs: [
      "In April 2026, your ordered product sales reached $445K, up approximately 18% year over year. Units ordered totaled 18,420 for the month with strong demand across boxing gloves and training gear.",
      "Marketplace total sales for the selected date range reached $10.2M on 486,034 units ordered, with average sales per order item holding near $23.00.",
      "Review Products with Growth Opportunities in the ASIN carousel—Sanabul gloves, gel wraps, and training apparel SKUs show a measurable sales gap versus similar ASINs in your category.",
    ],
  },
  asinAlerts: [
    {
      asin: "B0SAGLG14",
      title: "Sanabul Essential Boxing Gloves 14 oz Black/Gold",
      imageUrl: "/products/sanabul-boxing-gloves-14oz-gold.png",
      category: "growth_opportunities",
      metricLabel:
        "This ASIN has a sales gap of $22,610 when compared to similar ASINs",
      deltaAmount: 22610,
    },
    {
      asin: "B0SAQHW02",
      title: "Sanabul Easy Quick Hand Wraps Black/Yellow",
      imageUrl: "/products/sanabul-quick-hand-wraps.png",
      category: "growth_opportunities",
      metricLabel:
        "This ASIN has a sales gap of $16,380 when compared to similar ASINs",
      deltaAmount: 16380,
    },
    {
      asin: "B0SACPP03",
      title: "Sanabul Compression Spats Pants Black/Red",
      imageUrl: "/products/sanabul-compression-pants.png",
      category: "growth_opportunities",
      metricLabel:
        "This ASIN has a sales gap of $12,690 when compared to similar ASINs",
      deltaAmount: 12690,
    },
    {
      asin: "B0SASIG04",
      title: "Sanabul Shin & Instep Guards Black Pair",
      imageUrl: "/products/sanabul-shin-instep-guards.png",
      category: "growth_opportunities",
      metricLabel:
        "This ASIN has a sales gap of $10,465 when compared to similar ASINs",
      deltaAmount: 10465,
    },
    {
      asin: "B0SADEP05",
      title: "Sanabul Pro Double End Bag Black",
      imageUrl: "/products/sanabul-double-end-bag-pro.png",
      category: "declining_sales",
      metricLabel: "$2,168.30 decline in ordered product sales",
      deltaAmount: -2168.3,
    },
    {
      asin: "B0SABHG06",
      title: "Sanabul Boxing Headgear with Cheek Protection Black",
      imageUrl: "/products/sanabul-boxing-headgear.png",
      category: "increasing_sales",
      metricLabel: "$362.85 increase in ordered product sales",
      deltaAmount: 362.85,
    },
    {
      asin: "B0SATHP07",
      title: "Sanabul Muay Thai Pads Red/Black Pair",
      imageUrl: "/products/sanabul-thai-pads.png",
      category: "increasing_traffic",
      metricLabel: "1% increase in page views",
      deltaAmount: 42.9,
    },
    {
      asin: "B0SAGDP08",
      title: "Sanabul Pro Gym Duffel Bag Black",
      imageUrl: "/products/sanabul-gym-duffel-pro.png",
      category: "declining_traffic",
      metricLabel: "22% decline in page views",
      deltaAmount: -948,
    },
  ],
  ads: { spend: 428500, roas: 4.8, acos: 12.4 },
  conversion: { rate: 15.8, sessions: 1240000 },
};

export const amazonApexBundle = buildAmazonBundle(amazonApexDataConfig);
