"use client";

import { useRouter } from "@/i18n/navigation";
import { TArticleCategory } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useSearchParams } from "next/navigation";
import { useTransition } from "react";

type Props = {
  categories: (TArticleCategory & { _count: { articles: number } })[];
};

const BlogCategoriesList = ({ categories }: Props) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const selected = searchParams.get("category");

  const handleChange = (slug: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (slug && selected !== slug) {
      params.set("category", slug);
    } else {
      params.delete("category");
    }

    startTransition(() => {
      router.push(`?${params.toString()}`, { scroll: false });
    });
  };

  return (
    <div className={cn("flex flex-col gap-3", isPending && "opacity-50")}>
      {categories.map((category) => (
        <div
          key={category.id}
          onClick={() => handleChange(category.slug)}
          className="flex items-center justify-between cursor-pointer"
        >
          <span
            className={cn(
              "text-sm hover:text-primary transition-colors",
              selected === category.slug && "text-primary font-medium",
            )}
          >
            {category.translations[0]?.title}
          </span>

          <span className="text-sm text-muted-foreground">
            {category._count.articles}
          </span>
        </div>
      ))}
    </div>
  );
};

export default BlogCategoriesList;
