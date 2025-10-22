import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Icons } from "@/components/icons";

type StockCardProps = {
  name: string;
  price: string;
  changeAmount: number;
  changePercent: number;
};

export function StockCard({
  name,
  price,
  changeAmount,
  changePercent,
}: StockCardProps) {
  const isPositive = changePercent >= 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{name}</CardTitle>
        {isPositive ? (
          <Icons.ArrowUp className="h-4 w-4 text-accent" />
        ) : (
          <Icons.ArrowDown className="h-4 w-4 text-destructive" />
        )}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">${price}</div>
        <p
          className={cn("text-xs", isPositive ? "text-accent" : "text-destructive")}
        >
          {isPositive ? "+" : ""}
          {changeAmount.toFixed(2)} ({isPositive ? "+" : ""}
          {changePercent.toFixed(2)}%)
        </p>
      </CardContent>
    </Card>
  );
}
