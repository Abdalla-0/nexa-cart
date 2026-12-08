"use server";

import { Routes } from "@/constants/enums";
import prisma from "@/lib/prisma";
import { uploadImage } from "@/lib/uploadImage";
import {
  homePageSettingsSchema,
  THomePageSettingsSchema,
} from "@/validation/settings";
import { revalidatePath } from "next/cache";
import { requireAdmin, requireDashboardAccess } from "../server-utils";
import { AuthRequired } from "@/lib/utils";
import { cache } from "react";

export async function actionGetHomeSettings(locale: string) {
  try {
    await requireDashboardAccess();

    const settings = await prisma.homePageSettings.findUnique({
      where: { id: 1 },

      include: {
        translations: {
          where: { language: locale },
        },
      },
    });

    if (!settings) {
      return {
        success: true,
        data: undefined,
      };
    }

    const translation = settings.translations[0];

    const formattedData: THomePageSettingsSchema = {
      // hero
      heroImage: settings.heroImageUrl || undefined,
      heroButton1Link: settings.heroButton1Link || "",
      heroButton2Link: settings.heroButton2Link || "",
      // features
      featuresCard1Icon: settings.featuresCard1Icon || "FlaskConicalIcon",
      featuresCard2Icon: settings.featuresCard2Icon || "BadgeCheckIcon",
      featuresCard3Icon: settings.featuresCard3Icon || "HistoryIcon",
      // ads
      adsImage: settings.adsImageUrl || undefined,
      adsLink: settings.adsLink || "",
      // contact
      contactImage: settings.contactImageUrl || undefined,
      // toggles
      showTrending: settings.showTrending,
      showAds: settings.showAds,
      showTestimonials: settings.showTestimonials,
      translations: [
        {
          language: locale,
          // Hero
          heroTitle: translation?.heroTitle || "",
          heroDescription: translation?.heroDescription || "",
          heroButton1Text: translation?.heroButton1Text || "",
          heroButton2Text: translation?.heroButton2Text || "",
          // Features
          featuresTitle: translation?.featuresTitle || "",
          featuresSubtitle: translation?.featuresSubtitle || "",
          featuresDescription: translation?.featuresDescription || "",
          featuresCard1Title: translation?.featuresCard1Title || "",
          featuresCard1Description: translation?.featuresCard1Description || "",
          featuresCard2Title: translation?.featuresCard2Title || "",
          featuresCard2Description: translation?.featuresCard2Description || "",
          featuresCard3Title: translation?.featuresCard3Title || "",
          featuresCard3Description: translation?.featuresCard3Description || "",
          // Ads
          adsTitle: translation?.adsTitle || "",
          adsDescription: translation?.adsDescription || "",
          adsButtonText: translation?.adsButtonText || "",
          // Testimonials
          testimonialsTitle: translation?.testimonialsTitle || "",
          testimonialsSubtitle: translation?.testimonialsSubtitle || "",
          testimonialsDescription: translation?.testimonialsDescription || "",
          // Contact
          contactTitle: translation?.contactTitle || "",
          contactDescription: translation?.contactDescription || "",
        },
      ],
    };

    return {
      success: true,
      data: formattedData,
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: error instanceof AuthRequired ? error.message : "",
    };
  }
}
export const getHomeSettings = cache(async (locale: string) => {
  const settings = await prisma.homePageSettings.findUnique({
    where: { id: 1 },
    include: {
      translations: {
        where: { language: locale },
      },
    },
  });

  const translation = settings?.translations[0];

  return {
    // Hero
    hero: {
      image: settings?.heroImageUrl || "",
      button1Link: settings?.heroButton1Link || "",
      button2Link: settings?.heroButton2Link || "",

      title: translation?.heroTitle || "",
      description: translation?.heroDescription || "",
      button1Text: translation?.heroButton1Text || "",
      button2Text: translation?.heroButton2Text || "",
    },

    // Features
    features: {
      title: translation?.featuresTitle || "",
      subtitle: translation?.featuresSubtitle || "",
      description: translation?.featuresDescription || "",
      cards: [
        {
          icon: settings?.featuresCard1Icon || "FlaskConicalIcon",
          title: translation?.featuresCard1Title || "",
          description: translation?.featuresCard1Description || "",
        },
        {
          icon: settings?.featuresCard2Icon || "BadgeCheckIcon",
          title: translation?.featuresCard2Title || "",
          description: translation?.featuresCard2Description || "",
        },
        {
          icon: settings?.featuresCard3Icon || "HistoryIcon",
          title: translation?.featuresCard3Title || "",
          description: translation?.featuresCard3Description || "",
        },
      ],
    },

    // Ads
    ads: {
      image: settings?.adsImageUrl || "",
      link: settings?.adsLink || "",

      title: translation?.adsTitle || "",
      description: translation?.adsDescription || "",
      buttonText: translation?.adsButtonText || "",
    },
    // Testimonials
    testimonials: {
      title: translation?.testimonialsTitle || "",
      subtitle: translation?.testimonialsSubtitle || "",
      description: translation?.testimonialsDescription || "",
    },

    // Contact
    contact: {
      image: settings?.contactImageUrl || "",
      title: translation?.contactTitle || "",
      description: translation?.contactDescription || "",
    },

    // Controls
    controls: {
      showTrending: settings?.showTrending ?? true,
      showAds: settings?.showAds ?? true,
      showTestimonials: settings?.showTestimonials ?? true,
    },
  };
});
export const getTestimonialsSettings = cache(async (locale: string) => {
  const settings = await prisma.homePageSettings.findUnique({
    where: { id: 1 },
    select: {
      translations: {
        where: { language: locale },
        select: {
          testimonialsTitle: true,
          testimonialsSubtitle: true,
          testimonialsDescription: true,
        },
      },
    },
  });

  const translation = settings?.translations[0];

  return {
    title: translation?.testimonialsTitle || "",
    subtitle: translation?.testimonialsSubtitle || "",
    description: translation?.testimonialsDescription || "",
  };
});
export const getContactSettings = cache(async (locale: string) => {
  const settings = await prisma.homePageSettings.findUnique({
    where: { id: 1 },
    select: {
      contactImageUrl: true,
      translations: {
        where: { language: locale },
        select: {
          contactTitle: true,
          contactDescription: true,
        },
      },
    },
  });

  const translation = settings?.translations[0];

  return {
    image: settings?.contactImageUrl || "",
    title: translation?.contactTitle || "",
    description: translation?.contactDescription || "",
  };
});

export async function actionUpdateHomeSettings(formData: FormData) {
  try {
    await requireAdmin();

    const locale = formData.get("locale") as string;

    const heroImageFile = formData.get("heroImage") as File | null;
    const adsImageFile = formData.get("adsImage") as File | null;
    const contactImageFile = formData.get("contactImage") as File | null;

    const rawData = {
      heroImage: heroImageFile,
      heroButton1Link: formData.get("heroButton1Link"),
      heroButton2Link: formData.get("heroButton2Link"),

      featuresCard1Icon: formData.get("featuresCard1Icon"),
      featuresCard2Icon: formData.get("featuresCard2Icon"),
      featuresCard3Icon: formData.get("featuresCard3Icon"),

      adsImage: adsImageFile,
      adsLink: formData.get("adsLink"),

      contactImage: contactImageFile,

      showTrending: formData.get("showTrending") === "true",
      showAds: formData.get("showAds") === "true",
      showTestimonials: formData.get("showTestimonials") === "true",

      translations: JSON.parse(formData.get("translations") as string),
    };

    const validatedData = homePageSettingsSchema.safeParse(rawData);

    if (!validatedData.success) {
      return {
        success: false,
        message: validatedData.error.issues[0].message,
      };
    }

    let heroImageUrl: string | undefined;
    let adsImageUrl: string | undefined;
    let contactImageUrl: string | undefined;

    if (heroImageFile && heroImageFile.size > 0) {
      heroImageUrl = await uploadImage({
        file: heroImageFile,
        folder: "home",
        publicId: "hero-image",
      });
    }

    if (adsImageFile && adsImageFile.size > 0) {
      adsImageUrl = await uploadImage({
        file: adsImageFile,
        folder: "home",
        publicId: "ads-image",
      });
    }

    if (contactImageFile && contactImageFile.size > 0) {
      contactImageUrl = await uploadImage({
        file: contactImageFile,
        folder: "home",
        publicId: "contact-image",
      });
    }

    await prisma.homePageSettings.upsert({
      where: { id: 1 },

      update: {
        // hero
        heroButton1Link: validatedData.data.heroButton1Link,
        heroButton2Link: validatedData.data.heroButton2Link,
        // features
        featuresCard1Icon: validatedData.data.featuresCard1Icon,
        featuresCard2Icon: validatedData.data.featuresCard2Icon,
        featuresCard3Icon: validatedData.data.featuresCard3Icon,
        // ads
        adsLink: validatedData.data.adsLink,
        // toggles
        showTrending: validatedData.data.showTrending,
        showAds: validatedData.data.showAds,
        showTestimonials: validatedData.data.showTestimonials,
        // images
        ...(heroImageUrl && { heroImageUrl }),
        ...(adsImageUrl && { adsImageUrl }),
        ...(contactImageUrl && { contactImageUrl }),
        // translations
        translations: {
          deleteMany: { language: locale },
          create: validatedData.data.translations.map((tr) => ({
            language: locale,
            // hero
            heroTitle: tr.heroTitle,
            heroDescription: tr.heroDescription,
            heroButton1Text: tr.heroButton1Text,
            heroButton2Text: tr.heroButton2Text,
            // features
            featuresTitle: tr.featuresTitle,
            featuresSubtitle: tr.featuresSubtitle,
            featuresDescription: tr.featuresDescription,
            featuresCard1Title: tr.featuresCard1Title,
            featuresCard1Description: tr.featuresCard1Description,
            featuresCard2Title: tr.featuresCard2Title,
            featuresCard2Description: tr.featuresCard2Description,
            featuresCard3Title: tr.featuresCard3Title,
            featuresCard3Description: tr.featuresCard3Description,
            // ads
            adsTitle: tr.adsTitle,
            adsDescription: tr.adsDescription,
            adsButtonText: tr.adsButtonText,
            // testimonials
            testimonialsTitle: tr.testimonialsTitle,
            testimonialsSubtitle: tr.testimonialsSubtitle,
            testimonialsDescription: tr.testimonialsDescription,
            // contact
            contactTitle: tr.contactTitle,
            contactDescription: tr.contactDescription,
          })),
        },
      },

      create: {
        id: 1,
        // images
        heroImageUrl: heroImageUrl || "",
        adsImageUrl: adsImageUrl || "",
        contactImageUrl: contactImageUrl || "",
        // hero
        heroButton1Link: validatedData.data.heroButton1Link,
        heroButton2Link: validatedData.data.heroButton2Link,
        // features
        featuresCard1Icon: validatedData.data.featuresCard1Icon,
        featuresCard2Icon: validatedData.data.featuresCard2Icon,
        featuresCard3Icon: validatedData.data.featuresCard3Icon,
        // ads
        adsLink: validatedData.data.adsLink,
        // toggles
        showTrending: validatedData.data.showTrending,
        showAds: validatedData.data.showAds,
        showTestimonials: validatedData.data.showTestimonials,

        translations: {
          create: validatedData.data.translations.map((tr) => ({
            language: locale,
            // hero
            heroTitle: tr.heroTitle,
            heroDescription: tr.heroDescription,
            heroButton1Text: tr.heroButton1Text,
            heroButton2Text: tr.heroButton2Text,
            // features
            featuresTitle: tr.featuresTitle,
            featuresSubtitle: tr.featuresSubtitle,
            featuresDescription: tr.featuresDescription,
            featuresCard1Title: tr.featuresCard1Title,
            featuresCard1Description: tr.featuresCard1Description,
            featuresCard2Title: tr.featuresCard2Title,
            featuresCard2Description: tr.featuresCard2Description,
            featuresCard3Title: tr.featuresCard3Title,
            featuresCard3Description: tr.featuresCard3Description,
            // ads
            adsTitle: tr.adsTitle,
            adsDescription: tr.adsDescription,
            adsButtonText: tr.adsButtonText,
            // testimonials
            testimonialsTitle: tr.testimonialsTitle,
            testimonialsSubtitle: tr.testimonialsSubtitle,
            testimonialsDescription: tr.testimonialsDescription,
            // contact
            contactTitle: tr.contactTitle,
            contactDescription: tr.contactDescription,
          })),
        },
      },
    });

    revalidatePath(Routes.ADMIN_SETTINGS_HOMEPAGE);

    return {
      success: true,
      message: "shared.messages.homePageSettingsUpdated",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message:
        error instanceof AuthRequired ? error.message : "shared.messages.error",
    };
  }
}
