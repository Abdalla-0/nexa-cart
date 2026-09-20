import { routing } from "@/i18n/routing";
import prisma from "@/lib/prisma";
import { actionGetSingleArticle } from "@/server/articles/get";
import ArticleForm from "../../../_components/ArticleForm";
import { getTranslations } from "next-intl/server";
import { actionGetArticleCategories } from "@/server/articleCategories/get";

export async function generateStaticParams() {
  const articles = await prisma.article.findMany({
    select: { slug: true },
  });

  return articles.flatMap((article) =>
    routing.locales.map((locale) => ({
      locale,
      slug: article.slug,
    })),
  );
}

const UpdateArticlePage = async ({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) => {
  const { locale, slug } = await params;
  const article = await actionGetSingleArticle(slug, locale);
  const { categories } = await actionGetArticleCategories(locale, {});
  const t = await getTranslations("admin.titles");

  if (!article) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-red-500">Article not found</h1>
        <p>The slug &quot;{slug}&quot; does not exist.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <h1 className="text-center">{t("updateArticle")}</h1>
      <ArticleForm
        type="update"
        article={article}
        categories={categories ?? []}
      />
    </div>
  );
};

export default UpdateArticlePage;
