import { TOrderStatus, TPaymentStatus } from "@/lib/types";
import { Routes } from "./enums";

export const NavItems = [
  { key: "home", href: Routes.ROOT },
  { key: "shop", href: Routes.SHOP },
  { key: "blogs", href: Routes.BLOGS },
  { key: "about", href: Routes.ABOUT },
  { key: "contact", href: Routes.CONTACT },
  { key: "dashboard", href: Routes.ADMIN_PRODUCTS, adminOnly: true },
];

export const AVAILABLE_SIZES = [
  { value: "SIZE_10ML", label: "10 ML", vol: 10 },
  { value: "SIZE_25ML", label: "25 ML", vol: 25 },
  { value: "SIZE_30ML", label: "30 ML", vol: 30 },
  { value: "SIZE_50ML", label: "50 ML", vol: 50 },
  { value: "SIZE_100ML", label: "100 ML", vol: 100 },
];

export const ORDER_STATUS_TRANSITIONS: Record<TOrderStatus, TOrderStatus[]> = {
  PENDING: ["PROCESSING", "CANCELLED"],
  PROCESSING: ["SHIPPED", "CANCELLED"],
  SHIPPED: ["DELIVERED"],
  DELIVERED: [],
  CANCELLED: [],
};

export const PAYMENT_STATUS_TRANSITIONS: Record<
  TPaymentStatus,
  TPaymentStatus[]
> = {
  UNPAID: ["PAID"],
  PAID: ["UNPAID"],
};

export const POPULAR_CURRENCIES = [
  { label: "Egyptian Pound (EGP)", value: "EGP" },
  { label: "US Dollar (USD)", value: "USD" },
  { label: "Saudi Riyal (SAR)", value: "SAR" },
  { label: "UAE Dirham (AED)", value: "AED" },
  { label: "Euro (EUR)", value: "EUR" },
  { label: "Kuwaiti Dinar (KWD)", value: "KWD" },
];
