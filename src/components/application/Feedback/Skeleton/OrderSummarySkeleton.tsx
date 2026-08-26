import { Skeleton } from "@/components/ui/skeleton";

const OrderSummarySkeleton = () => {
  return (
    // التنسيق ده لازم يكون نفس تنسيق الـ Container بتاع الـ OrderSummary الأصلي
    <div className="border p-6 rounded-2xl bg-card space-y-6">
      {/* 1. Title Skeleton (Order Summary) */}
      <Skeleton className="h-7 w-40" />

      {/* 2. Products List Skeleton (Optional, لو بيظهر في الـ Checkout) */}
      <div className="space-y-4 pt-4 border-t border-muted/50">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex gap-4 items-center">
            <Skeleton className="size-16 rounded-lg" />
            <div className="space-y-2 flex-1">
              <Skeleton className="h-4 w-[70%]" />
              <Skeleton className="h-3 w-[40%]" />
            </div>
          </div>
        ))}
      </div>

      {/* 3. Coupon Input Skeleton */}
      <div className="pt-4 border-t border-muted/50 space-y-2">
        <Skeleton className="h-4 w-24" />
        <div className="flex gap-2">
          <Skeleton className="h-10 flex-1" />
          <Skeleton className="h-10 w-20" />
        </div>
      </div>

      {/* 4. Totals Skeleton (السحر هنا) */}
      <div className="space-y-4 pt-4 border-t border-muted/50">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex justify-between items-center">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-20" />
          </div>
        ))}

        {/* Total line (Border & Bold text skeleton) */}
        <div className="flex justify-between items-center border-t border-muted/50 pt-4">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-6 w-24" />
        </div>
      </div>

      {/* 5. Checkout Button Skeleton */}
      <Skeleton className="h-12 w-full mt-6" />
    </div>
  );
};

export default OrderSummarySkeleton;
