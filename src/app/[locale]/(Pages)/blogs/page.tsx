import FadeInUp from "@/components/application/Animation/FadeInUp";
import BlogCard from "@/components/application/BlogCard";
import BreadcrumbComponent from "@/components/shared/BreadcrumbComponent";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { Routes } from "@/constants/enums";
import { actionGetPublishedArticles } from "@/server/articles/get";
import { Calendar } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";
import SearchBlogs from "./_components/SearchBlogs";
import { actionGetArticleCategories } from "@/server/articleCategories/get";
import { formatDate } from "@/lib/utils";
import PaginationComponent from "@/components/shared/PaginationComponent";
import { Link } from "@/i18n/navigation";

// meta data
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("articles.title"),
    description: t("articles.description"),
  };
}

type Props = {
  searchParams: Promise<{
    category?: string;
    limit?: string;
    pageNumber?: string;
  }>;
};

const BlogsPage = async ({ searchParams }: Props) => {
  const params = await searchParams;
  const t = await getTranslations();
  const locale = await getLocale();

  // data
  const { articles, totalPages } = await actionGetPublishedArticles(locale, {
    pageNumber: Number(params.pageNumber) || 1,
    category: params.category,
    pageSize: 4,
    sort: { field: "createdAt", order: "asc" },
  });

  const { categories = [] } = await actionGetArticleCategories(locale, {});

  const { articles: recentBlogs } = await actionGetPublishedArticles(locale, {
    pageSize: 4,
    sort: { field: "createdAt", order: "desc" },
  });

  return (
    <FadeInUp>
      <section className="section-margin">
        <div className="container">
          <div className="grid gap-6">
            <SectionHeader
              tag="h1"
              title={t("blogsPage.title")}
              subtitle={t("blogsPage.subtitle")}
              containerClassName="mx-auto text-center"
              className="mb-0"
            />

            <BreadcrumbComponent
              href={Routes.ROOT}
              pagePrev={t("shared.pages.home")}
              pageCurrent={t("shared.pages.blogs")}
            />

            <div className="flex flex-col md:flex-row gap-4">
              {/* Blogs */}
              <div className="flex-1">
                <div className="grid lg:grid-cols-2 gap-6">
                  {articles.map((item) => (
                    <BlogCard
                      key={item.id}
                      article={item}
                      actionText={t("shared.actions.readMore")}
                    />
                  ))}
                </div>
                <PaginationComponent
                  pageNumber={Number(params.pageNumber) || 1}
                  totalPages={totalPages}
                  className="mt-4"
                />
              </div>

              {/* Sidebar */}
              <div className="w-100 max-w-full grid gap-6 divide-y divide-border h-fit [&>*:not(:last-child)]:pb-6">
                <SearchBlogs />

                {/* Top Categories */}
                <div>
                  <h2 className="text-lg font-semibold mb-4">
                    {t("blogsPage.topCategories")}
                  </h2>

                  <div className="flex flex-col gap-3">
                    {categories.map((category) => (
                      <div
                        key={category.id}
                        className="flex items-center justify-between"
                      >
                        <span className="text-sm hover:text-primary transition-colors cursor-pointer">
                          {category.name}
                        </span>

                        <span className="text-sm text-muted-foreground">
                          {category._count.articles}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Articles */}
                <div>
                  <h2 className="text-lg font-semibold mb-4">
                    {t("blogsPage.recentArticles")}
                  </h2>

                  <div className="flex flex-col gap-4">
                    {recentBlogs.map((blog) => (
                      <div
                        key={blog.id}
                        className="flex gap-3 group cursor-pointer"
                      >
                        <Link
                          href={`${Routes.BLOGS}/${blog.slug}`}
                          className="w-20 h-16 shrink-0 overflow-hidden rounded-md"
                        >
                          <Image
                            src={blog.image || ""}
                            alt={blog.articleTranslations[0]?.title}
                            width={1060}
                            height={810}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </Link>

                        <div className="flex flex-col gap-1 min-w-0">
                          <Link
                            href={`${Routes.BLOGS}/${blog.slug}`}
                            className="text-sm font-medium line-clamp-2 group-hover:text-primary transition-colors"
                          >
                            {blog.articleTranslations[0]?.title}
                          </Link>

                          <div className="flex items-center gap-1">
                            <Calendar size={16} className="text-primary" />
                            <span className="text-xs text-muted-foreground">
                              {formatDate(blog.publishedAt!, locale)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </FadeInUp>
  );
};

export default BlogsPage;
