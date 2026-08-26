import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ChevronsUpDown, Loader2 } from "lucide-react";

type StatusBadgeProps = {
  label: string;
  icon?: React.ReactNode;
  variant?:
    | "default"
    | "link"
    | "secondary"
    | "destructive"
    | "success"
    | "outline"
    | "ghost";
  className?: string;
  isLoading?: boolean;
  hasArrow?: boolean;
};

export const StatusBadge = ({
  label,
  icon,
  variant,
  isLoading,
  className,
  hasArrow = false,
}: StatusBadgeProps) => {
  return (
    <Badge
      variant={variant || "outline"}
      className={cn(
        "flex items-center gap-1.5 px-2 py-0.5 font-medium w-fit",
        className,
      )}
    >
      {hasArrow && <ChevronsUpDown className="size-4" />}
      <div className="flex items-center gap-1">
        {icon && <span className="shrink-0">{icon}</span>}
        <span className="element-center capitalize text-xs">
          {isLoading ? (
            <>
              <Loader2 className="animate-spin size-4" />
            </>
          ) : (
            label
          )}
        </span>
      </div>
    </Badge>
  );
};
