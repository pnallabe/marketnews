import { StockCard } from "@/components/dashboard/stock-card";
import type { Index } from "@/lib/types";

export function MarketOverview({ indices }: { indices: Index[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
      {indices.map((index) => (
        <StockCard
          key={index.name}
          name={index.name}
          price={index.price}
          changeAmount={index.changeAmount}
          changePercent={index.changePercent}
        />
      ))}
    </div>
  );
}
