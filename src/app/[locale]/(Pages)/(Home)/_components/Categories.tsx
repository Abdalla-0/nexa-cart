import SectionHeader from "@/components/shared/Text/SectionHeader";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { actionGetCategories } from "@/server/categories/get";
import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";

const Categories = async () => {
  const locale = await getLocale();
  const { categories } = await actionGetCategories(locale, {
    pageSize: 6,
    sort: { field: "createdAt", order: "asc" },
  });
  const t = await getTranslations("homePage.categories");
  if (!categories) return null;
  return (
    <section className="section-margin">
      <div className="container">
        <div>
          <SectionHeader title={t("title")} action />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {categories?.map((category) => (
              <CategoryCard
                key={category.id}
                imageSrc={category.image as string}
                title={category.translations[0]?.title}
                slug={category.slug}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Categories;

export const CategoryCard = ({
  imageSrc,
  title,
  slug,
}: {
  imageSrc: string;
  title: string;
  slug: string;
}) => {
  return (
    <Link
      href={`${Routes.SHOP}?category=${slug}`}
      className="flex flex-col items-center gap-4 text-center pt-4 pb-6 px-2 rounded-md border border-border group hover:shadow-hover hover:border-primary-hard transition-all"
    >
      <Image
        src={imageSrc}
        alt="Category Image"
        width={287}
        height={281}
        className="w-47.5 h-32.5 object-contain"
      />
      <h3 className="text-base md:text-lg line-clamp-1 group-hover:text-primary-hard transition-all">
        {title}
      </h3>
    </Link>
  );
};
