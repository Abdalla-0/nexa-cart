const SearchProductsSkeleton = () => {
  return (
    <div className="flex items-center gap-4 p-4 animate-pulse">
      {/* image placeholder */}
      <div className="size-20 bg-muted/20 rounded-lg" />

      <div className="flex-1 space-y-2">
        <div className="h-3 bg-muted/20 rounded w-3/4" />
        <div className="h-2 bg-muted/20 rounded w-1/2" />
        <div className="h-2 bg-muted/20 rounded w-10" />
      </div>
    </div>
  );
};

export default SearchProductsSkeleton;
