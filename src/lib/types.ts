export type Stock = {
  ticker: string;
  name: string;
  price: string;
  changeAmount: number;
  changePercent: number;
};

export type Index = {
  name:string;
  price: string;
  changeAmount: number;
  changePercent: number;
};

export type NewsArticle = {
  id: string;
  title: string;
  source: string;
  url: string;
  publishedAt: string;
};
