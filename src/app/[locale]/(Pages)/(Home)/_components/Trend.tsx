import ProductGridList from "@/components/application/Product/ProductGridList";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { TProduct } from "@/lib/types";
import { useTranslations } from "next-intl";

type Props = {
  products: TProduct[];
  showTrending?: boolean;
};
const Trend = ({ products, showTrending }: Props) => {
  const t = useTranslations("homePage.trend");
  if (!showTrending) return null;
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

export default Trend;
