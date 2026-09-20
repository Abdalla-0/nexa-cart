"use client";

import { InputComponent } from "@/components/shared/FormComponents";
import SwitchComponent from "@/components/shared/FormComponents/SwitchComponent";
import TextareaComponent from "@/components/shared/FormComponents/TextareaComponent";
import UploadImage from "@/components/shared/FormComponents/UploadImage";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { TArticle, TArticleCategory } from "@/lib/types";
import { actionAddArticle } from "@/server/articles/add";
import { actionUpdateArticle } from "@/server/articles/update";
import { articleSchema, TArticleSchema } from "@/validation/articles";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import BtnBack from "./BtnBack";
import CategoryCheckbox from "./CategoryCheckbox";

type Props = {
  type: "add" | "update";
  article?: TArticle;
  categories: TArticleCategory[];
};

const ArticleForm = ({ type, article, categories }: Props) => {
  const t = useTranslations("forms");
  const [isPending, startTransition] = useTransition();
  const locale = useLocale();

  const form = useForm({
    resolver: zodResolver(articleSchema),
    defaultValues: {
      image: article?.image ?? "",
      slug: article?.name ?? "",
      isFeatured: article?.isFeatured ?? false,
      isPublished: article?.isPublished ?? true,
      categoryId: article?.categoryId ?? undefined,
      translations: article?.articleTranslations?.map((tr) => ({
        title: tr.title ?? "",
        excerpt: tr.excerpt ?? "",
        content: tr.content ?? "",
      })) ?? [{ title: "", excerpt: "", content: "" }],
    },
  });

  const onSubmit = (data: TArticleSchema) => {
    startTransition(async () => {
      const formData = new FormData();

      Object.entries(data).forEach(([key, value]) => {
        if (key === "translations") {
          formData.append(key, JSON.stringify(value));
        } else if (key === "image" && value instanceof File) {
          formData.append(key, value);
        } else if (key === "isFeatured" || key === "isPublished") {
          formData.append(key, String(value));
        } else if (value !== undefined && value !== null) {
          formData.append(key, String(value));
        }
      });

      formData.append("name", data.slug);
      formData.append("locale", locale);

      if (type === "add") {
        const res = await actionAddArticle(formData);
        if (res.success) {
          toast.success(t(res.message));
          form.reset();
        } else {
          toast.error(t(res.message));
        }
      } else if (type === "update") {
        const res = await actionUpdateArticle(formData, String(article?.id));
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
        className="grid md:grid-cols-[auto_1fr] gap-10"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <UploadImage
          control={form.control}
          name="image"
          label="Upload Image"
          currentImage={article?.image as string | null}
        />
        <div className="min-w-0 space-y-6">
          <InputComponent
            control={form.control}
            name="slug"
            label={t("labels.slug")}
            placeholder={t("placeholders.preferEnglish")}
            disabled={type === "update"}
          />
          <InputComponent
            control={form.control}
            name={`translations.0.title`}
            label={t("labels.title")}
          />
          <TextareaComponent
            control={form.control}
            name={`translations.0.excerpt`}
            label={t("labels.excerpt")}
          />
          <TextareaComponent
            control={form.control}
            name={`translations.0.content`}
            label={t("labels.content")}
          />

          <CategoryCheckbox
            control={form.control}
            name="categoryId"
            label={t("labels.category")}
            categories={categories}
          />

          <div className="grid grid-cols-2 gap-4">
            <SwitchComponent
              control={form.control}
              name="isFeatured"
              label={t("labels.isFeatured")}
            />
            <SwitchComponent
              control={form.control}
              name="isPublished"
              label={t("labels.isPublished")}
            />
          </div>

          <Button
            size="lg"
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

export default ArticleForm;
