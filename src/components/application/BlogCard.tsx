import { ArrowRight, Tag, User } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/button";
import { Link } from "@/i18n/navigation";
import { Routes } from "@/constants/enums";
import { TArticle } from "@/lib/types";

type Props = {
  article: TArticle;
  actionText?: string;
};

const BlogCard = ({ article, actionText }: Props) => {
  const translation = article.articleTranslations[0];
  const categoryTitle = article.category?.translations[0]?.title;

  return (
    <div className="group bg-card rounded-lg overflow-hidden hover:shadow-hover transition-shadow duration-300">
      <Link href={`${Routes.BLOGS}/${article.slug}`}>
        <div className="relative w-full h-81 bg-muted">
          {article.image ? (
            <Image
              src={article.image}
              alt={translation?.title || "Article Image"}
              fill
              className="object-cover"
            />
          ) : null}
        </div>
      </Link>
      <div className="border border-border p-6">
        <div className="flex items-center gap-4">
          {categoryTitle && (
            <div className="flex items-center gap-2 text-muted">
              <Tag size={16} />
              {categoryTitle}
            </div>
          )}
          <div className="flex items-center gap-2 text-muted">
            <User size={16} />
            By Admin
          </div>
        </div>
        <h3 className="text-base font-semibold group-hover:text-primary-hard transition-colors mb-5 mt-2 line-clamp-2 min-h-12">
          {translation?.title}
        </h3>
        <Button variant="link" className="no-underline p-0!" asChild>
          <Link href={`${Routes.BLOGS}/${article.slug}`}>
            {actionText}
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default BlogCard;
