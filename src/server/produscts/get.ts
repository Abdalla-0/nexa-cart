"use server";
import { auth } from "@/auth";
import { Prisma } from "@/generated/prisma/client";
import prisma from "@/lib/prisma";
import { IProductOptions } from "@/lib/types";

export const actionGetProducts = async (
  locale: string,
  {
    limit,
    category,
    priceRange,
    pageNumber,
    rating,
    search,
    sort = { field: "createdAt", order: "desc" },
  }: IProductOptions = {},
) => {
  try {
    const session = await auth();
    const userId = session?.user?.id;
    let minPrice = 0;
    let maxPrice = 1000000;
    if (priceRange) {
      const [min, max] = priceRange.split("-").map(Number);
      minPrice = min || 0;
      maxPrice = max || 1000000;
    }

    const where: Prisma.ProductWhereInput = {
      ...(search && {
        translations: {
          some: { title: { contains: search, mode: "insensitive" } },
        },
      }),
      ...(priceRange && {
        price: {
          gte: minPrice,
          lte: maxPrice,
        },
      }),
      ...(rating && {
        averageRating: {
          gte: Number(rating),
        },
      }),
      ...(category && {
        categories: {
          some: {
            category: {
              slug: {
                contains: category,
                mode: "insensitive",
              },
              translations: {
                some: {
                  language: locale,
                },
              },
            },
          },
        },
      }),
    };
    const [products, totalCount] = await Promise.all([
      prisma.product.findMany({
        where,
        ...(pageNumber && limit && { skip: (pageNumber - 1) * limit }),
        ...(limit && { take: limit }),
        include: {
          translations: { where: { language: locale } },
          categories: {
            include: {
              category: {
                include: { translations: { where: { language: locale } } },
              },
            },
          },
          ...(userId && {
            wishlist: {
              where: { userId },
            },
          }),
          variants: true,
        },
        orderBy: { [sort.field]: sort.order },
      }),
      prisma.product.count({ where }),
    ]);
    const productsWithLike = products.map((product) => ({
      ...product,
      isLiked: !!product.wishlist?.length, // check if the product is in the wishlist
    }));
    return {
      products: productsWithLike,
      totalCount,
      totalPages: limit ? Math.ceil(totalCount / limit) : 1,
    };
  } catch (error) {
    console.log(error);
    return { success: false, message: "messages.error" };
  }
};

export async function getSearchProducts(locale: string, query: string) {
  if (!query) return [];

  const products = await prisma.product.findMany({
    where: {
      OR: [
        {
          translations: {
            some: {
              title: {
                contains: query,
                mode: "insensitive",
              },
            },
          },
        },
        {
          slug: {
            contains: query,
            mode: "insensitive",
          },
        },
      ],
    },
    include: {
      translations: {
        where: {
          language: locale,
        },
      },
      categories: {
        include: {
          category: {
            include: {
              translations: {
                where: { language: locale },
              },
            },
          },
        },
      },
      variants: true,
    },
  });

  return products;
}

export const actionGetSingleProduct = async (slug: string, locale: string) => {
  try {
    const product = await prisma.product.findUnique({
      where: { slug },
      include: {
        translations: {
          where: { language: locale },
        },
        categories: {
          include: {
            category: {
              include: {
                translations: {
                  where: { language: locale },
                },
              },
            },
          },
        },
        variants: true,
      },
    });
    return product;
  } catch (error) {
    console.log(error);
  }
};

export async function actionGetProductMetadata(slug: string, locale: string) {
  try {
    const product = await prisma.product.findUnique({
      where: { slug },
      select: {
        translations: {
          where: { language: locale },
          select: { title: true, description: true },
        },
        image: true,
        slug: true,
      },
    });
    if (!product)
      return { success: false, message: "shared.messages.productNotFound" };
    const data = {
      title: product.translations[0].title,
      description: product.translations[0].description,
      mainImage: product.image,
    };
    return { success: true, message: "shared.messages.success", data };
  } catch (error) {
    console.log(error);
    return { success: false, message: "shared.messages.error" };
  }
}
