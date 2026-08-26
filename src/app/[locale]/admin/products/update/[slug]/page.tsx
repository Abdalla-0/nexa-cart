import { routing } from "@/i18n/routing";
import prisma from "@/lib/prisma";
import { actionGetSingleProduct } from "@/server/produscts/get";
import ProductsForm from "../../../_components/ProductForm";
import { actionGetCategories } from "@/server/categories/get";
import { getTranslations } from "next-intl/server";

export async function generateStaticParams() {
  const products = await prisma.product.findMany({
    select: { slug: true },
  });

  return products.flatMap((product) =>
    routing.locales.map((locale) => ({
      locale,
      slug: product.slug,
    })),
  );
}

const UpdateProductPage = async ({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) => {
  // const t = useTranslations("forms");
  const { locale, slug } = await params;
  const product = await actionGetSingleProduct(slug, locale);
  const { categories } = await actionGetCategories(locale, {});
  const t = await getTranslations("admin.titles");

  if (!product) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-red-500">Product not found</h1>
        <p>The slug &quot;{slug}&quot; does not exist.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <h1 className="text-center">{t("updateProduct")}</h1>
      <ProductsForm
        type="update"
        product={product}
        categories={categories ?? []}
      />
    </div>
  );
};

export default UpdateProductPage;
