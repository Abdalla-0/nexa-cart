"use server";
import prisma from "@/lib/prisma";
import { SortOption } from "@/lib/types";

type Filters = {
  pageNumber?: number;
  search?: string;
  sort?: SortOption;
  pageSize?: number;
};
export const actionGetArticleCategories = async (
  locale: string,
  filters: Filters,
) => {
  const { pageNumber = 1, search, sort, pageSize = 10 } = filters;
  const skip = (pageNumber - 1) * pageSize;

  try {
    const where = {
      translations: {
        some: {
          language: locale,
          title: { contains: search, mode: "insensitive" as const },
        },
      },
    };

    const [categories, totalCount] = await prisma.$transaction([
      prisma.articleCategory.findMany({
        where,
        ...(pageSize && { take: pageSize }),
        ...(skip && { skip }),
        orderBy: { [sort?.field || "createdAt"]: sort?.order || "desc" },
        include: {
          translations: { where: { language: locale } },
          _count: {
            select: {
              articles: {
                where: {
                  isPublished: true,
                },
              },
            },
          },
        },
      }),
      prisma.articleCategory.count({ where }),
    ]);

    return { categories, totalCount };
  } catch (error) {
    console.log(error);
    return { categories: [], totalCount: 0 };
  }
};
export const actionGetSingleArticleCategory = async (
  slug: string,
  locale: string,
) => {
  try {
    const category = await prisma.articleCategory.findUnique({
      where: { slug },
      include: {
        translations: {
          where: { language: locale },
        },
      },
    });
    return category;
  } catch (error) {
    console.log(error);
  }
};
