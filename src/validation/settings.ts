import z from "zod";
import { imageSchema } from "./image";
// General
const generalTranslationsSchema = z.object({
  language: z.string(),
  siteName: z.string().min(1, "settings.forms.validations.siteName.required"),
  siteDescription: z
    .string()
    .min(1, "settings.forms.validations.siteDescription.required"),
});

export const generalSettingsSchema = z.object({
  logoUrl: imageSchema(),
  faviconUrl: imageSchema(),
  contactEmail: z.string().email(),
  contactPhone: z.string(),
  isMaintenanceMode: z.boolean().default(false),
  head: z.string().optional(),
  translations: z.array(generalTranslationsSchema),
});

// Financial
export const financialSettingsSchema = z.object({
  deliveryFee: z.coerce.number().min(0).default(100),
  freeDeliveryLimit: z.coerce.number().min(0).default(0),
  taxPercentage: z.coerce
    .number()
    .min(0)
    .max(100, "settings.forms.validations.taxPercentage.max")
    .default(0),
  currencyCode: z
    .string()
    .min(1, "settings.forms.validations.currencyCode.required")
    .default("EGP"),
});

// Home
const homeTranslationsSchema = z.object({
  language: z.string(),
  // Hero
  heroTitle: z.string().optional(),
  heroDescription: z.string().optional(),
  heroButton1Text: z.string().optional(),
  heroButton2Text: z.string().optional(),

  // Features
  featuresTitle: z.string().optional(),
  featuresSubtitle: z.string().optional(),
  featuresDescription: z.string().optional(),
  featuresCard1Title: z.string().optional(),
  featuresCard1Description: z.string().optional(),
  featuresCard2Title: z.string().optional(),
  featuresCard2Description: z.string().optional(),
  featuresCard3Title: z.string().optional(),
  featuresCard3Description: z.string().optional(),

  // Ads
  adsTitle: z.string().optional(),
  adsDescription: z.string().optional(),
  adsButtonText: z.string().optional(),

  // Testimonials
  testimonialsTitle: z.string().optional(),
  testimonialsSubtitle: z.string().optional(),
  testimonialsDescription: z.string().optional(),

  // Contact
  contactTitle: z.string().optional(),
  contactDescription: z.string().optional(),
});

export const homePageSettingsSchema = z.object({
  heroImage: imageSchema(),
  heroButton1Link: z.string().optional(),
  heroButton2Link: z.string().optional(),

  // features
  featuresCard1Icon: z.string().optional().default("FlaskConicalIcon"),
  featuresCard2Icon: z.string().optional().default("BadgeCheckIcon"),
  featuresCard3Icon: z.string().optional().default("HistoryIcon"),
  // ads
  adsImage: imageSchema(),
  adsLink: z.string().optional(),
  // contact
  contactImage: imageSchema(),
  // toggles
  showTrending: z.boolean().default(true),
  showAds: z.boolean().default(true),
  showTestimonials: z.boolean().default(true),

  translations: z.array(homeTranslationsSchema),
});

export type TGeneralSettingsSchema = z.infer<typeof generalSettingsSchema>;

export type TFinancialSettingsSchema = z.infer<typeof financialSettingsSchema>;

export type THomePageSettingsSchema = z.infer<typeof homePageSettingsSchema>;
