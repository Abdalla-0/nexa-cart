export enum Directions {
  RTL = "rtl",
  LTR = "ltr",
}

export enum Languages {
  ENGLISH = "en",
  ARABIC = "ar",
}

export enum Routes {
  // Pages
  ROOT = "/",
  SHOP = "/shop",
  ABOUT = "/about",
  BLOGS = "/blogs",
  CONTACT = "/contact",
  WISHLIST = "/wishlist",
  CART = "/cart",
  CHECKOUT = "/checkout",

  // Auth
  LOGIN = "/auth/login",
  REGISTER = "/auth/register",
  FORGOT_PASSWORD = "/auth/forgot-password",
  RESET_PASSWORD = "/auth/reset-password",
  VERIFY = "/auth/verify",

  // Profile
  PROFILE = "/profile",
  PROFILE_ORDERS = "/profile/orders",
  PROFILE_REVIEWS = "/profile/reviews",
  PROFILE_SETTINGS = "/profile/settings",

  MAINTENANCE = "/maintenance",

  // Admin
  ADMIN = "/admin",
  // Admin Products
  ADMIN_PRODUCTS = "/admin/products",
  ADMIN_PRODUCTS_ADD = "/admin/products/add",
  ADMIN_PRODUCTS_UPDATE = "/admin/products/update",
  // Admin Categories
  ADMIN_CATEGORIES = "/admin/categories",
  ADMIN_CATEGORIES_ADD = "/admin/categories/add",
  ADMIN_CATEGORIES_UPDATE = "/admin/categories/update",
  // Admin Articles
  ADMIN_ARTICLES = "/admin/articles",
  ADMIN_ARTICLES_ADD = "/admin/articles/add",
  ADMIN_ARTICLES_UPDATE = "/admin/articles/update",
  // Admin Article Categories
  ADMIN_ARTICLE_CATEGORIES = "/admin/article-categories",
  ADMIN_ARTICLES_CATEGORIES_ADD = "/admin/article-categories/add",
  ADMIN_ARTICLES_CATEGORIES_UPDATE = "/admin/article-categories/update",
  ADMIN_ARTICLE_COMMENTS = "/admin/article-comments",
  // Admin Orders
  ADMIN_ORDERS = "/admin/orders",
  // Admin Messages
  ADMIN_MESSAGES = "/admin/messages",
  // Admin Reviews
  ADMIN_REVIEWS = "/admin/reviews",
  // Admin Users
  ADMIN_USERS = "/admin/users",
  // Admin Settings
  ADMIN_SETTINGS = "/admin/settings",
  ADMIN_SETTINGS_GENERAL = "/admin/settings/general",
  ADMIN_SETTINGS_HOMEPAGE = "/admin/settings/home",
  ADMIN_SETTINGS_FINANCIAL = "/admin/settings/financial",
}

export enum Pages {
  HOME = "Home",
  PRODUCTS = "Products",
  ABOUT = "About",
  CONTACT = "Contact",
  CART = "Cart",
  PROFILE = "Profile",
  LOGIN = "signin",
  Register = "signup",
  FORGOT_PASSWORD = "forgot-password",
  CATEGORIES = "Categories",
  FAVORITES = "Favorites",
  USERS = "Users",
  ORDERS = "Orders",
  NEW = "new",
  EDIT = "edit",
}

export enum Environments {
  PROD = "production",
  DEV = "development",
}

export enum UserRole {
  USER = "USER",
  ADMIN = "ADMIN",
}
export enum UserStatus {
  ACTIVE = "ACTIVE",
  BANNED = "BANNED",
}
