import { auth } from "@/auth";
import createMiddleware from "next-intl/middleware";
import { NextResponse } from "next/server";
import { Routes, UserRole } from "./constants/enums";
import { routing } from "./i18n/routing";
import { getMaintenanceMode } from "./server/server-utils";
import {
  canAccessAdminDashboard,
  isDemoAccount,
  isRouteRestrictedForDemo,
} from "./demo.config";

const intlMiddleware = createMiddleware(routing);

const protectedRoutes = ["/profile", "/checkout", "/cart", "/wishlist"];

export default auth(async function middleware(req) {
  const { pathname } = req.nextUrl;

  const locales = routing.locales.join("|");
  const locale = req.nextUrl.locale || "en";

  const pathnameWithoutLocale = pathname.replace(
    new RegExp(`^/(${locales})`),
    "",
  );

  const isUserLoggedIn = Boolean(req.auth);
  const user = req.auth?.user;
  const isAdmin = user?.role === UserRole.ADMIN;
  const isDemo = isDemoAccount(user?.email);
  const isAuthPage = pathnameWithoutLocale.startsWith("/auth");

  if (isAuthPage && isUserLoggedIn) {
    const callbackUrl = req.nextUrl.searchParams.get("callbackUrl");

    return NextResponse.redirect(
      new URL(callbackUrl || Routes.PROFILE, req.nextUrl),
    );
  }

  const isProtectedRoute = protectedRoutes.some((route) =>
    pathnameWithoutLocale.startsWith(route),
  );

  if (isProtectedRoute && !isUserLoggedIn) {
    const loginUrl = new URL(Routes.LOGIN, req.nextUrl);
    loginUrl.searchParams.set("callbackUrl", req.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  const isAdminPage = pathnameWithoutLocale.startsWith("/admin");
  const isMaintenancePage = pathnameWithoutLocale.startsWith("/maintenance");

  const isMaintenance = await getMaintenanceMode();

  if (
    isMaintenance &&
    !isAdmin &&
    !isAuthPage &&
    !isAdminPage &&
    !isMaintenancePage
  ) {
    return NextResponse.redirect(new URL(`/${locale}/maintenance`, req.url));
  }

  if (isAdminPage) {
    if (!isUserLoggedIn) {
      const loginUrl = new URL(Routes.LOGIN, req.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }

    if (!canAccessAdminDashboard(user)) {
      return NextResponse.redirect(new URL(Routes.ROOT, req.url));
    }

    if (isDemo && isRouteRestrictedForDemo(pathnameWithoutLocale)) {
      return NextResponse.redirect(new URL(Routes.ADMIN_PRODUCTS, req.url));
    }
  }

  return intlMiddleware(req);
});

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
