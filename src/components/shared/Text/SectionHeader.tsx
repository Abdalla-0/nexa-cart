import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
type Props = {
  title: string;
  tag?: "h1" | "h2" | "h3";
  subtitle?: string;
  description?: string;
  action?: boolean;
  actionLink?: string;
  className?: string;
  containerClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  descriptionClassName?: string;
};
const SectionHeader = ({
  title,
  tag = "h2",
  subtitle,
  description,
  action,
  actionLink,
  className,
  containerClassName,
  titleClassName,
  subtitleClassName,
  descriptionClassName,
}: Props) => {
  const t = useTranslations("shared.actions");
  const Heading = tag;
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-4 md:gap-6 mb-8",
        className,
      )}
    >
      <div className={cn("grid gap-4", containerClassName)}>
        <div className="grid gap-2">
          <Heading className={cn("text-xl md:text-3xl", titleClassName)}>{title}</Heading>
          {subtitle && (
            <p className={cn("text-2xl md:text-3xl h3", subtitleClassName)}>
              {subtitle}
            </p>
          )}
        </div>
        {description && (
          <p className={cn("text-xl", descriptionClassName)}>{description}</p>
        )}
      </div>
      {action && (
        <Button
          variant={"ghost"}
          className="text-primary w-fit text-xs md:text-lg"
          asChild
        >
          <Link href={(actionLink as string) || Routes.SHOP}>
            {t("more")}
            <ChevronRight className="rtl:rotate-180" />
          </Link>
        </Button>
      )}
    </div>
  );
};

export default SectionHeader;
