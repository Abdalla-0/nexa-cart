import { actionGetCategories } from "@/server/categories/get";
import ProductsForm from "../../_components/ProductForm";
import { getLocale, getTranslations } from "next-intl/server";

const AddProductPage = async () => {
  const locale = await getLocale();
  const { categories } = await actionGetCategories(locale, {});
  const t = await getTranslations("admin.titles");
  return (
    <div className="space-y-5">
      <h1 className="text-center">{t("addProduct")}</h1>
      <ProductsForm type="add" categories={categories ?? []} />
    </div>
  );
};

export default AddProductPage;
