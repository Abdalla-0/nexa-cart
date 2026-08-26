import { DEFAULT_LIMIT } from "@/constants/variables";
import { clsx, type ClassValue } from "clsx";
import crypto from "crypto";
import slugify from "slugify";
import { twMerge } from "tailwind-merge";
import { getProductData } from "./product";
import { PaginationParams, TCartItem, TProduct } from "./types";
import { TFinancialSettingsSchema } from "@/validation/settings";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatCurrency = (
  number: number,
  currencyCode: string = "EGP",
) => {
  const CURRENCY_FORMATTER = new Intl.NumberFormat("en-EG", {
    currency: currencyCode,
    style: "currency",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  return CURRENCY_FORMATTER.format(number);
};

export function generateSlug(name: string) {
  if (!name) throw new Error("Name is required");

  const base = slugify(name, {
    lower: true,
    strict: true,
  });

  const key = crypto.randomBytes(3).toString("hex");

  return `${base}-${key}`;
}

export const mapProductToCartItem = (
  product: TProduct,
  variantId?: string,
): TCartItem => {
  const variant = product.variants?.find((v) => v.id === variantId);
  const { basePrice, discount, stock } = getProductData(product, variantId);

  return {
    slug: product.slug,
    productId: product.id,
    variantId: variant?.id,
    title: product.translations?.[0]?.title || "",
    description: product.translations?.[0]?.description || "",
    image: product.image,
    categories: product.categories.map(
      (cat) => cat.category.translations[0]?.title || "",
    ),
    price: basePrice,
    discount: discount,
    optionLabel: variant?.optionLabel || "",
    stock: stock,
    maxQuantity: product.maxQuantity || 0,
  };
};

export function getPaginationQuery(params: PaginationParams) {
  const limit = Number(params.limit) || DEFAULT_LIMIT;
  const page = Math.max(1, Number(params.pageNumber) || 1);
  const skip = (page - 1) * limit;
  const search = params.search?.trim() || "";

  return { limit, page, skip, search };
}

export class AuthRequired extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AuthRequired";
  }
}

export const formatDate = (date: Date | string, locale: string) =>
  new Date(date).toLocaleDateString(locale === "ar" ? "ar-EG" : "en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

export function calculateFinalInvoice(
  subtotal: number,
  config: TFinancialSettingsSchema,
) {
  const isFreeDelivery =
    config.freeDeliveryLimit > 0 && subtotal >= config.freeDeliveryLimit;
  const shipping = isFreeDelivery ? 0 : config.deliveryFee;
  const tax = (subtotal * config.taxPercentage) / 100;

  return {
    subtotal,
    shipping,
    tax,
    total: subtotal + shipping + tax,
    isFreeDelivery,
  };
}
