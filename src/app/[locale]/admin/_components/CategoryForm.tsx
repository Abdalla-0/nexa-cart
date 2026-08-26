"use client";
import { InputComponent } from "@/components/shared/FormComponents";
import UploadImage from "@/components/shared/FormComponents/UploadImage";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { TCategory } from "@/lib/types";
import { actionAddCategory } from "@/server/categories/add";
import { actionUpdateCategory } from "@/server/categories/update";
import { categorySchema, TCategorySchema } from "@/validation/category";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import BtnBack from "./BtnBack";

type Props = {
  type: "add" | "update";
  category?: TCategory;
};
const CategoriesForm = ({ type, category }: Props) => {
  const t = useTranslations("forms");

  const [isPending, startTransition] = useTransition();

  const locale = useLocale();

  const form = useForm({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      image: category?.image ?? null,
      name: category?.name ?? "",
      translations:
        category?.translations && category.translations.length > 0
          ? category.translations.map((tr) => ({
              title: tr.title ?? "",
            }))
          : [{ title: "" }],
    },
  });
  
  const onSubmit = (data: TCategorySchema) => {
    startTransition(async () => {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("translations", JSON.stringify(data.translations));
      formData.append("locale", locale);

      if (data.image instanceof File) {
        formData.append("image", data.image);
      }

      if (type === "add") {
        const res = await actionAddCategory(formData);
        if (res.success) {
          toast.success(t(res.message));
          form.reset();
        } else {
          toast.error(t(res.message));
        }
      } else if (type === "update") {
        const res = await actionUpdateCategory(formData, String(category?.id));
        if (res.success) {
          toast.success(t(res.message));
        } else {
          toast.error(t(res.message));
        }
      }
    });
  };
  return (
    <Form {...form}>
      <form className="grid md:grid-cols-[auto_1fr] gap-10" onSubmit={form.handleSubmit(onSubmit)}>
        <UploadImage
          control={form.control}
          name="image"
          label="Upload Image"
          currentImage={category?.image as string | null}
        />
        <div className="min-w-0 space-y-6">
          <InputComponent
            control={form.control}
            name={"name"}
            label={t("labels.slug")}
            placeholder={t("placeholders.preferEnglish")}
            disabled={type === "update"}
          />
          <InputComponent
            control={form.control}
            name={`translations.${0}.title`}
            label={t("labels.title")}
          />
          <Button
            size={"lg"}
            type="submit"
            className="mt-6 text-xl font-medium w-full"
            disabled={isPending}
          >
            {t(isPending ? "messages.loading" : "actions.save")}
          </Button>
          <BtnBack title={t("actions.back")} isPending={isPending} />
        </div>
      </form>
    </Form>
  );
};

export default CategoriesForm;
