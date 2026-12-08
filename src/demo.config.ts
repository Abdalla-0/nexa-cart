import { Routes, UserRole } from "@/constants/enums";
import { DEMO_EMAIL } from "./constants/variables";

export const DEMO_CONFIG = {
  enabled: true,
  email: DEMO_EMAIL,
  restrictedAdminRoutes: [
    Routes.ADMIN_USERS,
    Routes.ADMIN_MESSAGES,
  ] as string[],
} as const;

export function isDemoAccount(email?: string | null): boolean {
  if (!DEMO_CONFIG.enabled || !email) return false;
  return email.toLowerCase() === DEMO_CONFIG.email.toLowerCase();
}

export function canAccessAdminDashboard(
  user?: {
    role?: string | null;
    email?: string | null;
  } | null,
): boolean {
  if (!user) return false;
  return user.role === UserRole.ADMIN || isDemoAccount(user.email);
}

export function isRouteRestrictedForDemo(
  pathnameWithoutLocale: string,
): boolean {
  return DEMO_CONFIG.restrictedAdminRoutes.some((route) =>
    pathnameWithoutLocale.startsWith(route),
  );
}
