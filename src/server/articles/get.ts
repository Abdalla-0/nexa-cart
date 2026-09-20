"use server";
import { Prisma } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";
import { SortOption } from "@/lib/types";

type Filters = {
  pageNumber?: number;
  search?: string;
  sort?: SortOption;
  pageSize?: number;
};

export const actionGetArticles = async (locale: string, filters: Filters) => {
  const { pageNumber = 1, search, sort, pageSize = 10 } = filters;
  const skip = (pageNumber - 1) * pageSize;

  try {
    const where = {
      articleTranslations: {
        some: {
          language: locale,
          title: { contains: search, mode: "insensitive" as const },
        },
      },
    };

    const [articles, totalCount] = await prisma.$transaction([
      prisma.article.findMany({
        where,
        ...(pageSize && { take: pageSize }),
        ...(skip && { skip }),
        orderBy: { [sort?.field || "createdAt"]: sort?.order || "desc" },
        include: {
          articleTranslations: { where: { language: locale } },
          category: {
            include: { translations: { where: { language: locale } } },
          },
          comments: {
            orderBy: { createdAt: "desc" },
          },
        },
      }),
      prisma.article.count({ where }),
    ]);

    return { articles, totalCount };
  } catch (error) {
    console.log(error);
    return { articles: [], totalCount: 0 };
  }
};

type PublicFilters = {
  pageNumber?: number;
  search?: string;
  sort?: SortOption;
  pageSize?: number;
  category?: string;
};

export const actionGetPublishedArticles = async (
  locale: string,
  {
    pageNumber,
    pageSize,
    category,
    search,
    sort = { field: "publishedAt", order: "desc" },
  }: PublicFilters = {},
) => {
  try {
    const where: Prisma.ArticleWhereInput = {
      isPublished: true,
      ...(search && {
        articleTranslations: {
          some: { title: { contains: search, mode: "insensitive" } },
        },
      }),
      ...(category && {
        category: {
          slug: { contains: category, mode: "insensitive" },
        },
      }),
    };

    const [articles, totalCount] = await Promise.all([
      prisma.article.findMany({
        where,
        ...(pageNumber && pageSize && { skip: (pageNumber - 1) * pageSize }),
        ...(pageSize && { take: pageSize }),
        include: {
          articleTranslations: { where: { language: locale } },
          category: {
            include: { translations: { where: { language: locale } } },
          },
        },
        orderBy: { [sort.field]: sort.order },
      }),
      prisma.article.count({ where }),
    ]);

    return {
      articles,
      totalCount,
      totalPages: pageSize ? Math.ceil(totalCount / pageSize) : 1,
    };
  } catch (error) {
    console.log(error);
    return { articles: [], totalCount: 0, totalPages: 1 };
  }
};

export const actionGetSingleArticle = async (slug: string, locale: string) => {
  try {
    const article = await prisma.article.findUnique({
      where: { slug },
      include: {
        articleTranslations: { where: { language: locale } },
        category: {
          include: { translations: { where: { language: locale } } },
        },
        comments: {
          orderBy: { createdAt: "desc" },
          take: 5,
        },
        _count: {
          select: { comments: true },
        },
      },
    });
    return article;
  } catch (error) {
    console.log(error);
  }
};

export async function getSearchArticles(locale: string, query: string) {
  if (!query) return [];

  const articles = await prisma.article.findMany({
    where: {
      isPublished: true,
      OR: [
        {
          articleTranslations: {
            some: {
              title: { contains: query, mode: "insensitive" },
            },
          },
        },
        {
          articleTranslations: {
            some: {
              excerpt: { contains: query, mode: "insensitive" },
            },
          },
        },
        {
          slug: { contains: query, mode: "insensitive" },
        },
      ],
    },
    include: {
      articleTranslations: { where: { language: locale } },
      category: {
        include: { translations: { where: { language: locale } } },
      },
    },
  });

  return articles;
}

export async function actionGetArticleMetadata(slug: string, locale: string) {
  try {
    const article = await prisma.article.findUnique({
      where: { slug },
      select: {
        articleTranslations: {
          where: { language: locale },
          select: { title: true, excerpt: true },
        },
        image: true,
        slug: true,
      },
    });
    if (!article)
      return { success: false, message: "shared.messages.articleNotFound" };

    const data = {
      title: article.articleTranslations[0].title,
      description: article.articleTranslations[0].excerpt || "",
      mainImage: article.image,
    };
    return { success: true, message: "shared.messages.success", data };
  } catch (error) {
    console.log(error);
    return { success: false, message: "shared.messages.error" };
  }
}
