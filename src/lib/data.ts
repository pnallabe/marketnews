import type { Index, NewsArticle, Stock } from "./types";

export const indices: Index[] = [
  {
    name: "Dow Jones",
    price: "38,852.27",
    changeAmount: 145.79,
    changePercent: 0.38,
  },
  { name: "S&P 500", price: "5,127.79", changeAmount: 3.87, changePercent: 0.08 },
  {
    name: "Nasdaq",
    price: "16,019.27",
    changeAmount: -48.47,
    changePercent: -0.3,
  },
  {
    name: "Russell 2000",
    price: "2,071.18",
    changeAmount: -11.96,
    changePercent: -0.57,
  },
];

export const topGainers: Stock[] = [
  {
    ticker: "NVDA",
    name: "NVIDIA Corp",
    price: "875.28",
    changeAmount: 35.15,
    changePercent: 4.18,
  },
  {
    ticker: "META",
    name: "Meta Platforms",
    price: "483.59",
    changeAmount: 12.87,
    changePercent: 2.73,
  },
  {
    ticker: "TSLA",
    name: "Tesla, Inc.",
    price: "177.54",
    changeAmount: 2.76,
    changePercent: 1.58,
  },
  {
    ticker: "GOOGL",
    name: "Alphabet Inc.",
    price: "135.15",
    changeAmount: 1.95,
    changePercent: 1.46,
  },
  {
    ticker: "AMZN",
    name: "Amazon.com, Inc.",
    price: "175.35",
    changeAmount: 2.21,
    changePercent: 1.28,
  },
];

export const topLosers: Stock[] = [
  {
    ticker: "AAPL",
    name: "Apple Inc.",
    price: "169.12",
    changeAmount: -2.12,
    changePercent: -1.24,
  },
  {
    ticker: "MSFT",
    name: "Microsoft Corp",
    price: "406.22",
    changeAmount: -4.55,
    changePercent: -1.11,
  },
  {
    ticker: "JPM",
    name: "JPMorgan Chase",
    price: "189.05",
    changeAmount: -1.78,
    changePercent: -0.93,
  },
  {
    ticker: "V",
    name: "Visa Inc.",
    price: "275.58",
    changeAmount: -2.01,
    changePercent: -0.72,
  },
  {
    ticker: "UNH",
    name: "UnitedHealth Group",
    price: "488.50",
    changeAmount: -3.45,
    changePercent: -0.7,
  },
];

export const newsHeadlines: string[] = [
  "Fed hints at slower rate hikes, boosting market confidence.",
  "Tech stocks rally on strong earnings reports from sector giants.",
  "Oil prices surge amid geopolitical tensions in the Middle East.",
  "New inflation data comes in hotter than expected, rattling investors.",
  "Major automaker announces massive investment in EV production.",
];

export const newsArticles: NewsArticle[] = [
  {
    id: "1",
    title: "Fed Hints at Slower Rate Hikes, Boosting Market Confidence",
    source: "Reuters",
    url: "#",
    publishedAt: "2024-05-21T14:30:00Z",
  },
  {
    id: "2",
    title: "Tech Stocks Rally on Strong Earnings Reports From Sector Giants",
    source: "Bloomberg",
    url: "#",
    publishedAt: "2024-05-21T13:00:00Z",
  },
  {
    id: "3",
    title: "Oil Prices Surge Amid Geopolitical Tensions in the Middle East",
    source: "Wall Street Journal",
    url: "#",
    publishedAt: "2024-05-21T12:15:00Z",
  },
  {
    id: "4",
    title: "New Inflation Data Comes In Hotter Than Expected, Rattling Investors",
    source: "Financial Times",
    url: "#",
    publishedAt: "2024-05-21T11:45:00Z",
  },
  {
    id: "5",
    title: "Major Automaker Announces Massive Investment in EV Production",
    source: "CNBC",
    url: "#",
    publishedAt: "2024-05-21T10:00:00Z",
  },
];
