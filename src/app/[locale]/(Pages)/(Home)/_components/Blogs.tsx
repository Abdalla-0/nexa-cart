import BlogCard from "@/components/application/BlogCard";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { Routes } from "@/constants/enums";
import { actionGetPublishedArticles } from "@/server/articles/get";
import { getLocale, getTranslations } from "next-intl/server";

const Blogs = async () => {
  const t = await getTranslations();
  const locale = await getLocale();
  const { articles } = await actionGetPublishedArticles(locale, {
    pageSize: 3,
    sort: { field: "createdAt", order: "desc" },
  });

  if (!articles) return null;
  return (
    <section className="section-margin">
      <div className="container">
        <div>
          <SectionHeader
            title={t("homePage.blogs.title")}
            action
            actionLink={Routes.BLOGS}
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((item, index) => (
              <BlogCard
                key={index}
                article={item}
                actionText={t("shared.actions.readMore")}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blogs;
