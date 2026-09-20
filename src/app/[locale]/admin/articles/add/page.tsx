
import { actionGetArticleCategories } from "@/server/articleCategories/get";
import ArticleForm from "../../_components/ArticleForm";
import { getLocale, getTranslations } from "next-intl/server";

const AddArticlePage = async () => {
  const locale = await getLocale();
  const { categories } = await actionGetArticleCategories(locale, {});
  const t = await getTranslations("admin.titles");

  return (
    <div className="space-y-5">
      <h1 className="text-center">{t("addArticle")}</h1>
      <ArticleForm type="add" categories={categories ?? []} />
    </div>
  );
};

export default AddArticlePage;