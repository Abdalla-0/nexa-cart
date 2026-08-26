import BlogCard from "@/components/application/BlogCard";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { useTranslations } from "next-intl";
import blog1 from "@/assets/images/home/blog-1.jpg";
import blog2 from "@/assets/images/home/blog-2.jpg";
import blog3 from "@/assets/images/home/blog-3.jpg";
import { Routes } from "@/constants/enums";

const Blogs = () => {
  const t = useTranslations();
  const blogs = [
    {
      id: 1,
      slug: "1",
      title: t("homePage.blogs.card-1.title"),
      category: t("homePage.blogs.card-1.category"),
      month: t("homePage.blogs.card-1.month"),
      imgSrc: blog1,
    },
    {
      id: 2,
      slug: "2",
      title: t("homePage.blogs.card-2.title"),
      category: t("homePage.blogs.card-2.category"),
      month: t("homePage.blogs.card-2.month"),
      imgSrc: blog2,
    },
    {
      id: 3,
      slug: "3",
      title: t("homePage.blogs.card-3.title"),
      category: t("homePage.blogs.card-3.category"),
      month: t("homePage.blogs.card-3.month"),
      imgSrc: blog3,
    },
  ];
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
            {blogs.map((item, index) => (
              <BlogCard
                key={index}
                blog={item}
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
