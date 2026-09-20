"use client";
import { InputComponent } from "@/components/shared/FormComponents";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { TArticleCategory } from "@/lib/types";
import { actionAddArticleCategory } from "@/server/articleCategories/add";
import { actionUpdateArticleCategory } from "@/server/articleCategories/update";
import {
  articleCategorySchema,
  TArticleCategorySchema,
} from "@/validation/articleCategory";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import BtnBack from "./BtnBack";

type Props = {
  type: "add" | "update";
  category?: TArticleCategory;
};
const ArticleCategoriesForm = ({ type, category }: Props) => {
  const t = useTranslations("forms");

  const [isPending, startTransition] = useTransition();

  const locale = useLocale();

  const form = useForm({
    resolver: zodResolver(articleCategorySchema),
    defaultValues: {
      name: category?.name ?? "",
      translations:
        category?.translations && category.translations.length > 0
          ? category.translations.map((tr) => ({
              title: tr.title ?? "",
            }))
          : [{ title: "" }],
    },
  });

  const onSubmit = (data: TArticleCategorySchema) => {
    startTransition(async () => {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("translations", JSON.stringify(data.translations));
      formData.append("locale", locale);

      if (type === "add") {
        const res = await actionAddArticleCategory(formData);
        if (res.success) {
          toast.success(t(res.message));
          form.reset();
        } else {
          toast.error(t(res.message));
        }
      } else if (type === "update") {
        const res = await actionUpdateArticleCategory(
          formData,
          String(category?.id),
        );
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
      <form
        className="mx-auto md:max-w-4/5"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <div className="min-w-0 w-full space-y-6">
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

export default ArticleCategoriesForm;
