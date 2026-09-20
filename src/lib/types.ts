import {
  ArticleCategory,
  ArticleCategoryTranslation,
  ArticleComment,
  ArticleTranslation,
  Category,
  CategoryTranslation,
  CommentStatus,
  PaymentStatus,
  ProductCategory,
  ProductVariant,
} from "@/generated/prisma/client";

import { OrderStatus, Prisma } from "@/generated/prisma/client";
import { useTranslations } from "next-intl";

export type TServerActionResponse = { success: boolean; message: string };

export type TCategory = Category & { translations: CategoryTranslation[] };

export type TProductVariant = ProductVariant;

export type TProductCategory = ProductCategory & {
  category: TCategory;
};

type PrismaProduct = Prisma.ProductGetPayload<{
  include: {
    translations: true;
    categories: {
      include: {
        category: {
          include: {
            translations: true;
          };
        };
      };
    };
    variants: true;
  };
}>;

export type TProduct = PrismaProduct & {
  isLiked?: boolean;
};

export interface IProductOptions {
  limit?: number;
  pageNumber?: number;
  category?: string;
  priceRange?: string;
  rating?: number;
  search?: string;
  sort?: SortOption;
}
export type TSort<T = string> = {
  field: T | "createdAt";
  order: "asc" | "desc";
};

export type TOrderStatus = OrderStatus;
export type TPaymentStatus = PaymentStatus;

export type TCartItem = {
  slug: string;
  productId: string;
  variantId?: string;
  variants?: TProductVariant[];
  title: string;
  description?: string;
  image: string;
  categories: string[];
  price: number;
  stock: number;
  quantity?: number;
  maxQuantity?: number;
  discount?: number;
  optionLabel?: string;
};

export type CartState = {
  cartItems: TCartItem[];
  isLoading: boolean;
};

export type Ttranslations = ReturnType<typeof useTranslations>;

export type TUserReview = {
  rating: number;
  comment: string | null;
} | null;

export type TProductReview = Prisma.ReviewGetPayload<{
  include: {
    user: {
      select: {
        name: true;
      };
    };
  };
}>;

export type TTestiomnialsReviews = Prisma.ReviewGetPayload<{
  include: {
    user: {
      select: {
        name: true;
      };
    };
    product: {
      select: {
        translations: {
          where: {
            language: string;
          };
          select: {
            title?: true;
          };
        };
      };
    };
  };
}>;

export interface PaginationParams {
  pageNumber?: number | string;
  limit?: number | string;
  search?: string;
}

export type TAdminMessages = {
  id: string;
  name: string;
  email: string;
  message: string;
  isRead: boolean;
  createdAt: string;
};

export type TAdminReviews = Prisma.ReviewGetPayload<{
  include: {
    user: {
      select: {
        image: true;
        name: true;
        email: true;
      };
    };
    product: {
      select: {
        translations: {
          select: {
            title: true;
            language: true;
          };
        };
        image: true;
      };
    };
  };
}>;

export type TUserOrder = Prisma.OrderGetPayload<{
  include: {
    products: {
      select: {
        productId: true;
        productName: true;
        productImage: true;
        quantity: true;
        priceAtPurchase: true;
        discountPerUnit: true;
        variantOption: true;
        variantLabel: true;
      };
    };
    _count: { select: { products: true } };
  };
}>;
export type TAdminOrder = Prisma.OrderGetPayload<{
  include: {
    user: { select: { image: true; name: true; email: true; phone: true } };
    products: {
      select: {
        productId: true;
        productName: true;
        productImage: true;
        quantity: true;
        priceAtPurchase: true;
        discountPerUnit: true;
        variantOption: true;
        variantLabel: true;
      };
    };
    _count: { select: { products: true } };
  };
}>;

export type SortOption = {
  label?: string;
  field: string;
  order: "asc" | "desc";
};

export type AdminUserTableData = Prisma.UserGetPayload<{
  select: {
    id: true;
    name: true;
    email: true;
    phone: true;
    image: true;
    role: true;
    lastLoginAt: true;
    status: true;
    createdAt: true;
    emailVerified: true;
    _count: {
      select: { orders: true; reviews: true };
    };
  };
}>;

// src/types/home-settings.ts

export type THomePageSettings = {
  hero: {
    image: string;
    title: string;
    description: string;
    button1Link: string;
    button2Link: string;
    button1Text: string;
    button2Text: string;
  };

  features: {
    title: string;
    subtitle: string;
    description: string;

    cards: {
      icon: string;
      title: string;
      description: string;
    }[];
  };

  ads: {
    image: string;
    link: string;

    title: string;
    description: string;
    buttonText: string;
  };

  testimonials: {
    title: string;
    subtitle: string;
    description: string;
  };

  contact: {
    image: string;
    title: string;
    description: string;
  };

  controls: {
    showTrending: boolean;
    showAds: boolean;
    showTestimonials: boolean;
  };
};

export type GalleryItem = {
  id: string;
  url: string;
  order: number;
  file?: File;
};

// articles
export type TCommentStatus = CommentStatus;

export type TArticleTranslation = ArticleTranslation;

export type TArticleCategory = ArticleCategory & {
  translations: ArticleCategoryTranslation[];
};

export type TArticleComment = ArticleComment;

export type TArticle = Prisma.ArticleGetPayload<{
  include: {
    articleTranslations: true;
    category: {
      include: { translations: true };
    };
  };
}>;

export type TArticleWithComments = Prisma.ArticleGetPayload<{
  include: {
    articleTranslations: true;
    category: {
      include: { translations: true };
    };
    comments: true;
  };
}>;
