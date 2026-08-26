import { getTranslations } from "next-intl/server";
import CategoriesForm from "../../_components/CategoryForm";

const AddCategoryPage = async () => {
  const t = await getTranslations("admin.titles");
  return (
    <div className="space-y-5">
      <h1 className="text-center">{t("addCategory")}</h1>
      <CategoriesForm type="add" />
    </div>
  );
};

export default AddCategoryPage;
