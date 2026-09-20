import { Link } from "@/i18n/navigation";
import { Routes } from "@/constants/enums";
import { TArticle } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import Image from "next/image";
import { Calendar } from "lucide-react";

type Props = {
  articles: TArticle[];
  locale: string;
};

const RecentArticlesList = ({ articles, locale }: Props) => {
  return (
    <div className="flex flex-col gap-4">
      {articles.map((article) => {
        const title = article.articleTranslations[0]?.title;
        return (
          <Link
            key={article.id}
            href={`${Routes.BLOGS}/${article.slug}`}
            className="flex gap-3 group cursor-pointer"
          >
            <div className="relative w-20 h-16 shrink-0 overflow-hidden rounded-md">
              <Image
                src={article.image || ""}
                alt={title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="flex flex-col gap-1 min-w-0">
              <span className="text-sm font-medium line-clamp-2 group-hover:text-primary transition-colors">
                {title}
              </span>

              <div className="flex items-center gap-1">
                <Calendar size={16} className="text-primary" />
                <span className="text-xs text-muted-foreground">
                  {formatDate(article.publishedAt!, locale)}
                </span>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default RecentArticlesList;
