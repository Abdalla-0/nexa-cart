"use client";
import { InputComponent } from "@/components/shared/FormComponents";
import SwitchComponent from "@/components/shared/FormComponents/SwitchComponent";
import TextareaComponent from "@/components/shared/FormComponents/TextareaComponent";
import UploadImage from "@/components/shared/FormComponents/UploadImage";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { actionUpdateGeneralSettings } from "@/server/settings/general";
import {
  generalSettingsSchema,
  TGeneralSettingsSchema,
} from "@/validation/settings";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

type Props = {
  data?: TGeneralSettingsSchema;
};
const GeneralForm = ({ data }: Props) => {
  const t = useTranslations();

  const [isPending, startTransition] = useTransition();

  const locale = useLocale();

  const form = useForm({
    resolver: zodResolver(generalSettingsSchema),
    defaultValues: {
      logoUrl: data?.logoUrl,
      faviconUrl: data?.faviconUrl,
      contactEmail: data?.contactEmail ?? "abdallah.atef0@gmail.com",
      contactPhone: data?.contactPhone ?? "+201118125994",
      head: data?.head ?? "",
      isMaintenanceMode: data?.isMaintenanceMode ?? false,
      translations:
        data?.translations && data.translations.length > 0
          ? data.translations.map((tr) => ({
              language: tr.language ?? locale,
              siteName: tr.siteName ?? "",
              siteDescription: tr.siteDescription ?? "",
            }))
          : [{ language: locale, siteName: "", siteDescription: "" }],
    },
  });

  const onSubmit = (data: TGeneralSettingsSchema) => {
    startTransition(async () => {
      const formData = new FormData();
      formData.append("locale", locale);
      formData.append("contactEmail", data.contactEmail);
      formData.append("contactPhone", data.contactPhone);
      formData.append("head", data.head || "");
      formData.append("isMaintenanceMode", String(data.isMaintenanceMode));
      formData.append("translations", JSON.stringify(data.translations));

      if (data.logoUrl instanceof File) {
        formData.append("logoUrl", data.logoUrl);
      }
      if (data.faviconUrl instanceof File) {
        formData.append("faviconUrl", data.faviconUrl);
      }
      const res = await actionUpdateGeneralSettings(formData);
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
        {/* --- Section 1: Branding (Logos) --- */}
        <div className="bg-card p-6 rounded-xl border shadow-sm">
          <h3 className="text-lg font-semibold mb-4">
            {t("settings.general.sections.branding")}
          </h3>
          <div className="flex flex-col md:flex-row items-center gap-10 justify-center">
            <div className="space-y-2 text-center">
              <UploadImage
                control={form.control}
                name="logoUrl"
                label={t("settings.forms.labels.siteLogo")}
                currentImage={data?.logoUrl as string | null}
              />
              <p className="text-xs text-muted-foreground">
                {t("settings.forms.descriptions.logo")}
              </p>
            </div>
            <div className="space-y-2 text-center">
              <UploadImage
                control={form.control}
                name="faviconUrl"
                label={t("settings.forms.labels.siteFavicon")}
                currentImage={data?.faviconUrl as string | null}
              />
              <p className="text-xs text-muted-foreground">
                {t("settings.forms.descriptions.favicon")}
              </p>
            </div>
          </div>
        </div>

        {/* --- Section 2: Localization (Texts) --- */}
        <div className="bg-card p-6 rounded-xl border shadow-sm space-y-4">
          <h3 className="text-lg font-semibold">
            {t("settings.general.sections.info")}
          </h3>
          <div className="grid grid-cols-1 gap-4">
            <InputComponent
              control={form.control}
              name="translations.0.siteName"
              label={t("settings.forms.labels.siteName")}
            />
            <InputComponent
              control={form.control}
              name="translations.0.siteDescription"
              label={t("settings.forms.labels.siteDescription")}
            />
          </div>
        </div>

        {/* --- Section 3: Contact & Status --- */}
        <div className="bg-card p-6 rounded-xl border shadow-sm space-y-4">
          <h3 className="text-lg font-semibold">
            {t("settings.general.sections.contact")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputComponent
              control={form.control}
              name="contactEmail"
              label={t("settings.forms.labels.contactEmail")}
            />
            <InputComponent
              control={form.control}
              name="contactPhone"
              label={t("settings.forms.labels.contactPhone")}
            />
            <div className="md:col-span-2">
              <TextareaComponent
                control={form.control}
                name="head"
                label={t("settings.forms.labels.headTag")}
                placeholder={t("settings.forms.placeholders.headTag")}
              />
            </div>
          </div>
          <Separator className="my-4" />
          <SwitchComponent
            control={form.control}
            name="isMaintenanceMode"
            label={t("settings.forms.labels.isMaintenanceMode")}
            description={t("settings.forms.descriptions.isMaintenanceMode")}
          />
        </div>

        <Button size="lg" type="submit" className="w-full" disabled={isPending}>
          {t(isPending ? "shared.messages.loading" : "shared.actions.save")}
        </Button>
      </form>
    </Form>
  );
};

export default GeneralForm;
