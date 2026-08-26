import { cn } from "@/lib/utils";

const ProductSkeleton = () => {
  return (
    <div className="bg-muted/20 overflow-hidden animate-pulse">
      {/* image placeholder */}
      <div className="h-50 w-full bg-muted/30" />
      <div className="p-4 space-y-2">
        {/* title placeholder */}
        <div className="h-3 w-5/6 bg-muted rounded-full" />
        {/* price placeholder */}
        <div className="h-3 w-3/4 bg-muted rounded-md" />
        {/* rating placeholder */}
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-3 w-3 bg-muted rounded-full" />
          ))}
        </div>
      </div>
    </div>
  );
};

const ProductListSkeleton = ({
  itemsCount = 6,
  className,
}: {
  itemsCount?: number;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "grid gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3",
        className,
      )}
    >
      {[...Array(itemsCount)].map((_, i) => (
        <ProductSkeleton key={i} />
      ))}
    </div>
  );
};

export default ProductListSkeleton;
