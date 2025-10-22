"use client";

import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { analyzeMarketSentimentAction } from "@/app/actions";
import { Skeleton } from "@/components/ui/skeleton";
import { Icons } from "@/components/icons";
import type { Stock, Index } from "@/lib/types";
import type { AnalyzeMarketSentimentOutput } from "@/ai/flows/analyze-market-sentiment";

type MarketSentimentProps = {
  topGainers: Stock[];
  topLosers: Stock[];
  indicesPerformance: Index[];
  newsHeadlines: string[];
  onSentimentLoaded: (sentiment: AnalyzeMarketSentimentOutput | null) => void;
  onLoadingStateChange: (loading: boolean) => void;
};

export function MarketSentiment({
  topGainers,
  topLosers,
  indicesPerformance,
  newsHeadlines,
  onSentimentLoaded,
  onLoadingStateChange,
}: MarketSentimentProps) {
  const [sentiment, setSentiment] =
    useState<AnalyzeMarketSentimentOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const getSentiment = async () => {
      setLoading(true);
      onLoadingStateChange(true);
      const input = {
        topGainers: topGainers.map((s) => ({
          ticker: s.ticker,
          changePercent: s.changePercent,
        })),
        topLosers: topLosers.map((s) => ({
          ticker: s.ticker,
          changePercent: s.changePercent,
        })),
        indicesPerformance: indicesPerformance.map((i) => ({
          index: i.name,
          changePercent: i.changePercent,
        })),
        newsHeadlines,
      };

      const result = await analyzeMarketSentimentAction(input);

      if (result.success && result.data) {
        setSentiment(result.data);
        onSentimentLoaded(result.data);
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: result.error,
        });
        onSentimentLoaded(null);
      }
      setLoading(false);
      onLoadingStateChange(false);
    };

    getSentiment();
  }, [topGainers, topLosers, indicesPerformance, newsHeadlines, toast, onSentimentLoaded, onLoadingStateChange]);

  const SentimentIcon = ({
    sentiment,
  }: {
    sentiment: "bullish" | "bearish" | "neutral";
  }) => {
    switch (sentiment) {
      case "bullish":
        return <Icons.ArrowUp className="h-8 w-8 text-accent" />;
      case "bearish":
        return <Icons.ArrowDown className="h-8 w-8 text-destructive" />;
      default:
        return <Icons.Minus className="h-8 w-8 text-muted-foreground" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Market Sentiment</CardTitle>
        <CardDescription>AI-powered sentiment analysis.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {loading ? (
          <>
            <Skeleton className="h-8 w-1/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </>
        ) : sentiment ? (
          <div className="flex flex-col items-center justify-center space-y-2 text-center">
            <SentimentIcon sentiment={sentiment.sentiment} />
            <p className="text-2xl font-bold capitalize">{sentiment.sentiment}</p>
            <p className="text-sm text-muted-foreground">{sentiment.summary}</p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Could not load market sentiment.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
