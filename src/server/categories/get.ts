"use server";
import prisma from "@/lib/prisma";
import { SortOption } from "@/lib/types";

type Filters = {
  pageNumber?: number;
  search?: string;
  sort?: SortOption;
  pageSize?: number;
};
export const actionGetCategories = async (locale: string, filters: Filters) => {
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
      prisma.category.findMany({
        where,
        ...(pageSize && { take: pageSize }),
        ...(skip && { skip }),
        orderBy: { [sort?.field || "createdAt"]: sort?.order || "desc" },
        include: {
          translations: { where: { language: locale } },
        },
      }),
      prisma.category.count({ where }),
    ]);

    return { categories, totalCount };
  } catch (error) {
    console.log(error);
    return { categories: [], totalCount: 0 };
  }
};
export const actionGetSingleCategory = async (slug: string, locale: string) => {
  try {
    const category = await prisma.category.findUnique({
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
