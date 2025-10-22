import { Header } from "@/components/dashboard/header";
import { MarketOverview } from "@/components/dashboard/market-overview";
import { TopMovers } from "@/components/dashboard/top-movers";
import { MarketSentiment } from "@/components/dashboard/market-sentiment";
import { NewsFeed } from "@/components/dashboard/news-feed";
import { AiReports } from "@/components/dashboard/ai-reports";
import {
  indices,
  topGainers,
  topLosers,
  newsArticles,
  newsHeadlines,
} from "@/lib/data";

export default function Home() {
  const marketData = {
    indices,
    topGainers,
    topLosers,
    newsArticles,
    newsHeadlines,
  };
  const {
    indices: indicesData,
    topGainers: gainersData,
    topLosers: losersData,
    newsArticles: articlesData,
    newsHeadlines: headlinesData,
  } = marketData;

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <MarketOverview indices={indicesData} />
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <TopMovers gainers={gainersData} losers={losersData} />
          </div>
          <div className="space-y-4 md:space-y-8">
            <MarketSentiment
              topGainers={gainersData}
              topLosers={losersData}
              indicesPerformance={indicesData}
              newsHeadlines={headlinesData}
            />
            <NewsFeed articles={articlesData} />
          </div>
        </div>
        <AiReports marketData={marketData} />
      </main>
    </div>
  );
}
