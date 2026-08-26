"use client";
import { InputComponent } from "@/components/shared/FormComponents";
import TextareaComponent from "@/components/shared/FormComponents/TextareaComponent";
import UploadImage from "@/components/shared/FormComponents/UploadImage";
import UploadImages from "@/components/shared/FormComponents/UploadImages";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { TCategory, TProduct } from "@/lib/types";
import { actionAddProduct } from "@/server/produscts";
import { actionUpdateProduct } from "@/server/produscts/update";
import {
  addProductSchema,
  TProductSchema,
  updateProductSchema,
} from "@/validation/product";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import BtnBack from "./BtnBack";
import CategoriesCheckboxes from "./CategoriesCheckboxes";
import ProductVariants from "./ProductVariants";

type Props = {
  type: "add" | "update";
  product?: TProduct;
  categories: TCategory[];
};
const ProductsForm = ({ type, product, categories }: Props) => {
  const t = useTranslations("forms");

  const [isPending, startTransition] = useTransition();

  const locale = useLocale();

  const form = useForm({
    resolver: zodResolver(
      type === "add" ? addProductSchema : updateProductSchema,
    ),
    defaultValues: {
      image: product?.image ?? "",
      gallery:
        product?.gallery?.map((url, index) => ({
          id: `existing-${index}`,
          url,
          order: index + 1,
        })) ?? [],
      name: product?.name ?? "",
      price: product?.price ?? 0,
      discount: product?.discount ?? 0,
      maxQuantity: product?.maxQuantity ?? "",
      stock: product?.stock ?? 0,
      categories: product?.categories
        ? product.categories.map((cat) => cat.categoryId)
        : [],
      variants:
        product?.variants?.map((variant) => ({
          option: variant.option ?? "",
          optionLabel: variant.optionLabel ?? "",
          price: variant.price,
          stock: variant.stock,
          discount: variant.discount,
        })) ?? [],
      translations: product?.translations?.map((tr) => ({
        title: tr.title ?? "",
        description: tr.description ?? "",
        longTitle: tr.longTitle ?? "",
        longDescription: tr.longDescription ?? "",
      })) ?? [
        { title: "", description: "", longTitle: "", longDescription: "" },
      ],
    },
  });

  const onSubmit = (data: TProductSchema) => {
    startTransition(async () => {
      const formData = new FormData();

      const galleryItems = data.gallery ?? [];
      const newFiles = galleryItems.filter((item) => item.file instanceof File);
      const existingUrls = galleryItems
        .filter((item) => !item.file)
        .map((item) => ({ url: item.url, order: item.order }));

      newFiles.forEach((item) => {
        if (item.file) {
          formData.append("gallery", item.file);
          formData.append("galleryOrders[]", String(item.order));
        }
      });

      formData.append("remainingExistingGallery", JSON.stringify(existingUrls));

      Object.entries(data).forEach(([key, value]) => {
        if (
          key === "translations" ||
          key === "gallery" ||
          key === "categories" ||
          key === "variants"
        ) {
          if (key !== "gallery") {
            formData.append(key, JSON.stringify(value));
          }
        } else if (key === "image" && value instanceof File) {
          formData.append(key, value);
        } else if (value !== undefined && value !== null) {
          formData.append(key, String(value));
        }
      });
      formData.append("locale", locale);

      if (type === "add") {
        const res = await actionAddProduct(formData);
        if (res.success) {
          toast.success(t(res.message));
          form.reset();
        } else {
          toast.error(t(res.message));
        }
      } else if (type === "update") {
        const res = await actionUpdateProduct(formData, String(product?.id));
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
          currentImage={product?.image as string | null}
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
          <TextareaComponent
            control={form.control}
            name={`translations.${0}.description`}
            label={t("labels.description")}
          />

          <TextareaComponent
            control={form.control}
            name={`translations.${0}.longDescription`}
            label={t("labels.longDescription")}
          />

          <div className="grid grid-cols-2 gap-6">
            <InputComponent
              control={form.control}
              name={"price"}
              label={t("labels.price")}
              type="number"
            />
            <InputComponent
              control={form.control}
              name={"maxQuantity"}
              label={t("labels.maxQuantity")}
              type="number"
            />
            <InputComponent
              control={form.control}
              name={"discount"}
              label={t("labels.discount")}
              type="number"
            />
            <InputComponent
              control={form.control}
              name={"stock"}
              label={t("labels.stock")}
              type="number"
            />
          </div>

          <CategoriesCheckboxes
            name="categories"
            control={form.control}
            categories={categories}
            label={t("labels.categories")}
          />
          <ProductVariants
            control={form.control}
            name={"variants"}
            label={t("labels.size")}
          />
          <UploadImages control={form.control} name="gallery" />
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

export default ProductsForm;
