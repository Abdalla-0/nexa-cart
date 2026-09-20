import FadeInUp from "@/components/application/Animation/FadeInUp";
import BreadcrumbComponent from "@/components/shared/BreadcrumbComponent";
import { Routes } from "@/constants/enums";
import Image from "next/image";
import SearchBlogs from "../_components/SearchBlogs";

import { Link } from "@/i18n/navigation";
import { formatDate } from "@/lib/utils";
import { actionGetArticleCategories } from "@/server/articleCategories/get";
import {
  actionGetArticleMetadata,
  actionGetPublishedArticles,
  actionGetSingleArticle,
} from "@/server/articles/get";
import { getTranslations } from "next-intl/server";
import CommentList from "./_components/CommentList";
import AddCommentForm from "./_components/AddCommentForm";

type Props = { params: Promise<{ slug: string; locale: string }> };

// meta data
export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const { data } = await actionGetArticleMetadata(slug, locale);
  return {
    title: data?.title || "Article Not Found",
    description: data?.description?.slice(0, 160) || "",

    openGraph: {
      // images: data?.mainImage ? [data.mainImage] : [],
      images: data?.mainImage
        ? [
            {
              url: data.mainImage,
              width: 1200,
              height: 630,
              alt: data?.title || "Article Not Found",
            },
          ]
        : [],
    },
  };
}

const BlogPage = async ({ params }: Props) => {
  const t = await getTranslations();
  const { slug, locale } = await params;
  const article = await actionGetSingleArticle(slug, locale);
  const { articles: recentBlogs } = await actionGetPublishedArticles(locale, {
    pageSize: 3,
  });

  const { categories } = await actionGetArticleCategories(locale, {
    pageSize: 6,
  });
  return (
    <FadeInUp>
      <section className="section-margin">
        <div className="container">
          <div className="grid gap-6">
            <BreadcrumbComponent
              href={Routes.BLOGS}
              pagePrev={t("shared.pages.home")}
              pageCurrent={`${article?.articleTranslations[0].title}`}
            />

            <div className="flex flex-col md:flex-row gap-6">
              {/* Article */}
              <article className="flex-1 min-w-0">
                <div className="grid gap-6">
                  {/* Article Image */}
                  <div className="relative aspect-video overflow-hidden rounded-lg">
                    <Image
                      src={article?.image || ""}
                      alt={article?.articleTranslations[0].title || ""}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Article Meta */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <span className="text-primary">
                      {article?.category?.translations?.[0]?.title ??
                        article?.category?.name ??
                        ""}
                    </span>

                    <span>By Admin </span>

                    <span>
                      {article?.publishedAt
                        ? formatDate(article.publishedAt, locale)
                        : ""}
                    </span>

                    {/* <span>
                      {article.commentsCount}{" "}
                      {t("blogPage.article.commentsLabel")}
                    </span> */}
                  </div>

                  {/* Article Title */}
                  <h1 className="text-2xl md:text-3xl font-semibold">
                    {article?.articleTranslations[0].title}
                  </h1>

                  {/* Article Content */}
                  <div className="grid gap-5">
                    <p className="font-medium leading-7">
                      {article?.articleTranslations[0].content}
                    </p>
                  </div>

                  {/* Leave a Comment */}
                  <div className="grid gap-6">
                    <h2 className="text-xl font-semibold">
                      {t("blogPage.article.leaveComment")}
                    </h2>

                    {article && (
                      <AddCommentForm
                        articleId={article.id}
                        articleSlug={article.slug}
                      />
                    )}
                  </div>

                  {/* Comments */}
                  <div className="grid gap-6">
                    <h2 className="text-xl font-semibold">
                      {t("blogPage.article.commentsTitle")}
                    </h2>

                    {article && (
                      <CommentList
                        articleId={article.id}
                        initialComments={article.comments ?? []}
                        totalCount={article._count?.comments ?? 0}
                        locale={locale}
                      />
                    )}
                  </div>
                </div>
              </article>

              {/* Sidebar */}
              <aside className="w-100 max-w-full shrink-0 grid gap-6 divide-y divide-border h-fit [&>*:not(:last-child)]:pb-6">
                <SearchBlogs />

                {/* Top Categories */}
                <div>
                  <h2 className="text-lg font-semibold mb-4">
                    {t("blogPage.topCategories")}
                  </h2>

                  <div className="flex flex-col gap-3">
                    {categories.map((category) => (
                      <div
                        key={category.id}
                        className="flex items-center justify-between"
                      >
                        <span className="text-sm hover:text-primary transition-colors cursor-pointer">
                          {category.translations[0].title}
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
                    {t("blogPage.recentArticles")}
                  </h2>

                  <div className="flex flex-col gap-4">
                    {recentBlogs.map((blog) => (
                      <div
                        key={blog.id}
                        className="flex gap-3 group cursor-pointer"
                      >
                        <Link
                          href={`${Routes.BLOGS}/${blog.slug}`}
                          className="relative w-20 h-16 shrink-0 overflow-hidden rounded-md"
                        >
                          <Image
                            src={blog.image || ""}
                            alt={blog.articleTranslations[0].title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </Link>

                        <div className="flex flex-col gap-1 min-w-0">
                          <Link
                            href={`${Routes.BLOGS}/${blog.slug}`}
                            className="text-sm font-medium line-clamp-2 group-hover:text-primary transition-colors"
                          >
                            {blog.articleTranslations[0].title}
                          </Link>

                          <span className="text-xs text-muted-foreground">
                            {formatDate(blog.publishedAt!, locale)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </FadeInUp>
  );
};

export default BlogPage;
