import { routing } from "@/i18n/routing";
import prisma from "@/lib/prisma";
import { actionGetSingleArticleCategory } from "@/server/articleCategories/get";
import { getTranslations } from "next-intl/server";
import ArticleCategoriesForm from "../../../_components/ArticleCategoriesForm";

export async function generateStaticParams() {
  const categories = await prisma.articleCategory.findMany({
    select: { slug: true },
  });

  return categories.flatMap((category) =>
    routing.locales.map((locale) => ({
      locale,
      slug: category.slug,
    })),
  );
}

const UpdateArticleCategoryPage = async ({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) => {
  // const t = useTranslations("forms");
  const { locale, slug } = await params;
  const category = await actionGetSingleArticleCategory(slug, locale);
  const t = await getTranslations("admin.titles");

  if (!category) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-red-500">Category not found</h1>
        <p>The slug &quot;{slug}&quot; does not exist.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <h1 className="text-center">{t("updateCategory")}</h1>
      <ArticleCategoriesForm type="update" category={category} />
    </div>
  );
};

export default UpdateArticleCategoryPage;
