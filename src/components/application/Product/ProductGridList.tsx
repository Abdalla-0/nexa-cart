import PaginationComponent from "@/components/shared/PaginationComponent";
import { TProduct } from "@/lib/types";
import { cn } from "@/lib/utils";
import ProductCard from "./ProductCard";

type Props = {
  items: TProduct[];
  className?: string;
  pagination?: {
    totalPages: number;
    currentPage: number;
    route: string;
  };
};

const ProductGridList = ({ items, className, pagination }: Props) => {
  return (
    <>
      <div
        className={cn(
          "grid",
          "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5",
          className,
        )}
      >
        {items &&
          items.length > 0 &&
          items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
      </div>

      {pagination && pagination.totalPages > 1 && (
        <PaginationComponent
          totalPages={pagination.totalPages}
          pageNumber={pagination.currentPage}
        />
      )}
    </>
  );
};

export default ProductGridList;
