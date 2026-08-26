"use client";

import { InputComponent } from "@/components/shared/FormComponents";
import SwitchComponent from "@/components/shared/FormComponents/SwitchComponent";
import TextareaComponent from "@/components/shared/FormComponents/TextareaComponent";
import UploadImage from "@/components/shared/FormComponents/UploadImage";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { actionUpdateHomeSettings } from "@/server/settings/homePage";
import {
  homePageSettingsSchema,
  THomePageSettingsSchema,
} from "@/validation/settings";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

type Props = {
  data?: THomePageSettingsSchema;
};

const HomePageForm = ({ data }: Props) => {
  const t = useTranslations();
  const [isPending, startTransition] = useTransition();
  const locale = useLocale();

  const form = useForm({
    resolver: zodResolver(homePageSettingsSchema),
    defaultValues: {
      // hero
      heroImage: data?.heroImage,
      heroButton1Link: data?.heroButton1Link ?? "",
      heroButton2Link: data?.heroButton2Link ?? "",
      // features
      featuresCard1Icon: data?.featuresCard1Icon ?? "FlaskConicalIcon",
      featuresCard2Icon: data?.featuresCard2Icon ?? "BadgeCheckIcon",
      featuresCard3Icon: data?.featuresCard3Icon ?? "HistoryIcon",
      // ads
      adsImage: data?.adsImage,
      adsLink: data?.adsLink ?? "",
      // contact
      contactImage: data?.contactImage,
      showTrending: data?.showTrending ?? true,
      showAds: data?.showAds ?? true,
      showTestimonials: data?.showTestimonials ?? true,

      translations:
        data?.translations && data.translations.length > 0
          ? data.translations.map((tr) => ({
              language: tr.language ?? locale,
              // hero
              heroTitle: tr.heroTitle ?? "",
              heroDescription: tr.heroDescription ?? "",
              heroButton1Text: tr.heroButton1Text ?? "",
              heroButton2Text: tr.heroButton2Text ?? "",
              // features
              featuresTitle: tr.featuresTitle ?? "",
              featuresSubtitle: tr.featuresSubtitle ?? "",
              featuresDescription: tr.featuresDescription ?? "",
              featuresCard1Title: tr.featuresCard1Title ?? "",
              featuresCard1Description: tr.featuresCard1Description ?? "",
              featuresCard2Title: tr.featuresCard2Title ?? "",
              featuresCard2Description: tr.featuresCard2Description ?? "",
              featuresCard3Title: tr.featuresCard3Title ?? "",
              featuresCard3Description: tr.featuresCard3Description ?? "",
              // ads
              adsTitle: tr.adsTitle ?? "",
              adsDescription: tr.adsDescription ?? "",
              adsButtonText: tr.adsButtonText ?? "",
              // testimonials
              testimonialsTitle: tr.testimonialsTitle ?? "",
              testimonialsSubtitle: tr.testimonialsSubtitle ?? "",
              testimonialsDescription: tr.testimonialsDescription ?? "",
              // contact
              contactTitle: tr.contactTitle ?? "",
              contactDescription: tr.contactDescription ?? "",
            }))
          : [
              {
                language: locale,
                // hero
                heroTitle: "",
                heroDescription: "",
                heroButton1Text: "",
                heroButton2Text: "",
                // features
                featuresTitle: "",
                featuresSubtitle: "",
                featuresDescription: "",
                featuresCard1Title: "",
                featuresCard1Description: "",
                featuresCard2Title: "",
                featuresCard2Description: "",
                featuresCard3Title: "",
                featuresCard3Description: "",
                // ads
                adsTitle: "",
                adsDescription: "",
                adsButtonText: "",
                // testimonials
                testimonialsTitle: "",
                testimonialsSubtitle: "",
                testimonialsDescription: "",
                // contact
                contactTitle: "",
                contactDescription: "",
              },
            ],
    },
  });

  const onSubmit = (values: THomePageSettingsSchema) => {
    startTransition(async () => {
      const formData = new FormData();

      formData.append("locale", locale);

      formData.append("heroButton1Link", values.heroButton1Link || "");

      formData.append("heroButton2Link", values.heroButton2Link || "");

      formData.append("featuresCard1Icon", values.featuresCard1Icon || "");

      formData.append("featuresCard2Icon", values.featuresCard2Icon || "");

      formData.append("featuresCard3Icon", values.featuresCard3Icon || "");

      formData.append("adsLink", values.adsLink || "");

      formData.append("showTrending", String(values.showTrending));
      formData.append("showAds", String(values.showAds));
      formData.append("showTestimonials", String(values.showTestimonials));

      formData.append("translations", JSON.stringify(values.translations));

      if (values.heroImage instanceof File) {
        formData.append("heroImage", values.heroImage);
      }

      if (values.adsImage instanceof File) {
        formData.append("adsImage", values.adsImage);
      }

      if (values.contactImage instanceof File) {
        formData.append("contactImage", values.contactImage);
      }

      const res = await actionUpdateHomeSettings(formData);

      if (res.success) {
        toast.success(t(res.message));
      } else {
        toast.error(t(res.message));
      }
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 pb-10">
        {/* ================= Hero Section ================= */}

        <div className="bg-card p-6 rounded-xl border shadow-sm space-y-6">
          <h3 className="text-lg font-semibold">
            {t("settings.homePage.sections.hero")}
          </h3>

          <div className="flex justify-center">
            <UploadImage
              control={form.control}
              name="heroImage"
              label={t("settings.forms.labels.heroImage")}
              currentImage={data?.heroImage as string | null}
            />
          </div>

          <div className="grid grid-cols-1 gap-4">
            <InputComponent
              control={form.control}
              name="translations.0.heroTitle"
              label={t("settings.forms.labels.heroTitle")}
            />

            <TextareaComponent
              control={form.control}
              name="translations.0.heroDescription"
              label={t("settings.forms.labels.heroDescription")}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputComponent
              control={form.control}
              name="translations.0.heroButton1Text"
              label={t("settings.forms.labels.heroButton1Text")}
            />

            <InputComponent
              control={form.control}
              name="heroButton1Link"
              label={t("settings.forms.labels.heroButton1Link")}
            />

            <InputComponent
              control={form.control}
              name="translations.0.heroButton2Text"
              label={t("settings.forms.labels.heroButton2Text")}
            />

            <InputComponent
              control={form.control}
              name="heroButton2Link"
              label={t("settings.forms.labels.heroButton2Link")}
            />
          </div>
        </div>

        {/* ================= Features Section ================= */}

        <div className="bg-card p-6 rounded-xl border shadow-sm space-y-6">
          <h3 className="text-lg font-semibold">
            {t("settings.homePage.sections.features")}
          </h3>

          <div className="grid grid-cols-1 gap-4">
            <InputComponent
              control={form.control}
              name="translations.0.featuresTitle"
              label={t("settings.forms.labels.featuresTitle")}
            />

            <InputComponent
              control={form.control}
              name="translations.0.featuresSubtitle"
              label={t("settings.forms.labels.featuresSubtitle")}
            />

            <TextareaComponent
              control={form.control}
              name="translations.0.featuresDescription"
              label={t("settings.forms.labels.featuresDescription")}
            />
          </div>

          <Separator />

          {/* Card 1 */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputComponent
              control={form.control}
              name="featuresCard1Icon"
              label={t("settings.forms.labels.featuresCard1Icon")}
            />

            <InputComponent
              control={form.control}
              name="translations.0.featuresCard1Title"
              label={t("settings.forms.labels.featuresCard1Title")}
            />

            <div className="md:col-span-2">
              <TextareaComponent
                control={form.control}
                name="translations.0.featuresCard1Description"
                label={t("settings.forms.labels.featuresCard1Description")}
              />
            </div>
          </div>

          {/* Card 2 */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputComponent
              control={form.control}
              name="featuresCard2Icon"
              label={t("settings.forms.labels.featuresCard2Icon")}
            />

            <InputComponent
              control={form.control}
              name="translations.0.featuresCard2Title"
              label={t("settings.forms.labels.featuresCard2Title")}
            />

            <div className="md:col-span-2">
              <TextareaComponent
                control={form.control}
                name="translations.0.featuresCard2Description"
                label={t("settings.forms.labels.featuresCard2Description")}
              />
            </div>
          </div>

          {/* Card 3 */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputComponent
              control={form.control}
              name="featuresCard3Icon"
              label={t("settings.forms.labels.featuresCard3Icon")}
            />

            <InputComponent
              control={form.control}
              name="translations.0.featuresCard3Title"
              label={t("settings.forms.labels.featuresCard3Title")}
              className="w-full"
            />

            <div className="md:col-span-2">
              <TextareaComponent
                control={form.control}
                name="translations.0.featuresCard3Description"
                label={t("settings.forms.labels.featuresCard3Description")}
              />
            </div>
          </div>
        </div>

        {/* ================= Ads Section ================= */}

        <div className="bg-card p-6 rounded-xl border shadow-sm space-y-6">
          <h3 className="text-lg font-semibold">
            {t("settings.homePage.sections.ads")}
          </h3>

          <div className="flex justify-center">
            <UploadImage
              control={form.control}
              name="adsImage"
              label={t("settings.forms.labels.adsImage")}
              currentImage={data?.adsImage as string | null}
            />
          </div>

          <div className="grid grid-cols-1 gap-4">
            <InputComponent
              control={form.control}
              name="translations.0.adsTitle"
              label={t("settings.forms.labels.adsTitle")}
            />

            <TextareaComponent
              control={form.control}
              name="translations.0.adsDescription"
              label={t("settings.forms.labels.adsDescription")}
            />

            <InputComponent
              control={form.control}
              name="translations.0.adsButtonText"
              label={t("settings.forms.labels.adsButtonText")}
            />

            <InputComponent
              control={form.control}
              name="adsLink"
              label={t("settings.forms.labels.adsLink")}
            />
          </div>
        </div>

        {/* ================= Testimonials Section ================= */}

        <div className="bg-card p-6 rounded-xl border shadow-sm space-y-4">
          <h3 className="text-lg font-semibold">
            {t("settings.homePage.sections.testimonials")}
          </h3>

          <InputComponent
            control={form.control}
            name="translations.0.testimonialsTitle"
            label={t("settings.forms.labels.testimonialsTitle")}
          />

          <InputComponent
            control={form.control}
            name="translations.0.testimonialsSubtitle"
            label={t("settings.forms.labels.testimonialsSubtitle")}
          />

          <TextareaComponent
            control={form.control}
            name="translations.0.testimonialsDescription"
            label={t("settings.forms.labels.testimonialsDescription")}
          />
        </div>

        {/* ================= Contact Section ================= */}

        <div className="bg-card p-6 rounded-xl border shadow-sm space-y-4">
          <h3 className="text-lg font-semibold">
            {t("settings.homePage.sections.contact")}
          </h3>

          <div className="flex justify-center">
            <UploadImage
              control={form.control}
              name="contactImage"
              label={t("settings.forms.labels.contactImage")}
              currentImage={data?.contactImage as string | null}
            />
          </div>

          <InputComponent
            control={form.control}
            name="translations.0.contactTitle"
            label={t("settings.forms.labels.contactTitle")}
          />

          <TextareaComponent
            control={form.control}
            name="translations.0.contactDescription"
            label={t("settings.forms.labels.contactDescription")}
          />
        </div>

        {/* ================= Controls ================= */}

        <div className="bg-card p-6 rounded-xl border shadow-sm space-y-4">
          <h3 className="text-lg font-semibold">
            {t("settings.homePage.sections.controls")}
          </h3>

          <SwitchComponent
            control={form.control}
            name="showTrending"
            label={t("settings.forms.labels.showTrending")}
            description={t("settings.forms.descriptions.showTrending")}
          />
          <SwitchComponent
            control={form.control}
            name="showAds"
            label={t("settings.forms.labels.showAds")}
            description={t("settings.forms.descriptions.showAds")}
          />
          <SwitchComponent
            control={form.control}
            name="showTestimonials"
            label={t("settings.forms.labels.showTestimonials")}
            description={t("settings.forms.descriptions.showTestimonials")}
          />
        </div>

        <Button size="lg" type="submit" className="w-full" disabled={isPending}>
          {t(isPending ? "shared.messages.loading" : "shared.actions.save")}
        </Button>
      </form>
    </Form>
  );
};

export default HomePageForm;
