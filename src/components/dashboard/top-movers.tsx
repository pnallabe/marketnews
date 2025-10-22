import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Stock } from "@/lib/types";
import { cn } from "@/lib/utils";

export function TopMovers({
  gainers,
  losers,
}: {
  gainers: Stock[];
  losers: Stock[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Movers</CardTitle>
        <CardDescription>Today's biggest stock price movements.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="gainers">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="gainers">Top Gainers</TabsTrigger>
            <TabsTrigger value="losers">Top Losers</TabsTrigger>
          </TabsList>
          <TabsContent value="gainers">
            <MoversTable stocks={gainers} />
          </TabsContent>
          <TabsContent value="losers">
            <MoversTable stocks={losers} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

function MoversTable({ stocks }: { stocks: Stock[] }) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Ticker</TableHead>
            <TableHead className="hidden sm:table-cell">Name</TableHead>
            <TableHead className="text-right">Price</TableHead>
            <TableHead className="text-right">% Change</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {stocks.map((stock) => (
            <TableRow key={stock.ticker}>
              <TableCell className="font-medium">{stock.ticker}</TableCell>
              <TableCell className="hidden sm:table-cell">
                {stock.name}
              </TableCell>
              <TableCell className="text-right">${stock.price}</TableCell>
              <TableCell
                className={cn(
                  "text-right",
                  stock.changePercent >= 0 ? "text-accent" : "text-destructive"
                )}
              >
                {stock.changePercent.toFixed(2)}%
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
