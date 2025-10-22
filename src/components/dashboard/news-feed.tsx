import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Icons } from "@/components/icons";
import type { NewsArticle } from "@/lib/types";
import { formatDistanceToNow } from "date-fns";

export function NewsFeed({ articles }: { articles: NewsArticle[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top News</CardTitle>
        <CardDescription>Today's market-moving headlines.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {articles.map((article) => (
            <li key={article.id} className="group flex items-start gap-4">
              <div className="flex-shrink-0 pt-1">
                <Icons.News className="h-4 w-4 text-muted-foreground" />
              </div>
              <div>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium hover:underline"
                >
                  {article.title}
                </a>
                <p className="text-xs text-muted-foreground">
                  {article.source} &middot;{" "}
                  {formatDistanceToNow(new Date(article.publishedAt), {
                    addSuffix: true,
                  })}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
