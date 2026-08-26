import ProductGridList from "@/components/application/Product/ProductGridList";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { TProduct } from "@/lib/types";
import { useTranslations } from "next-intl";

type Props = {
  products: TProduct[];
};
const Shop = ({ products }: Props) => {
  const t = useTranslations("homePage.shop");
  return (
    <section className="section-margin-lg">
      <div className="container">
        <div>
          <SectionHeader title={t("title")} action />
          <ProductGridList items={products} />
        </div>
      </div>
    </section>
  );
};

export default Shop;
