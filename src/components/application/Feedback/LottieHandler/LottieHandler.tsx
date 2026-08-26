"use client";
import { useEffect, useRef } from "react";
import Lottie, { LottieRefCurrentProps } from "lottie-react";
import empty from "@/assets/lottieFiles/empty.json";
import notFound from "@/assets/lottieFiles/error404.json";
import loading from "@/assets/lottieFiles/loading.json";
import error from "@/assets/lottieFiles/error.json";
import serverLoading from "@/assets/lottieFiles/serverLoading.json";
import success from "@/assets/lottieFiles/success.json";
import FadeInUp from "../../Animation/FadeInUp";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { Routes } from "@/constants/enums";

const LottieFilesMap = {
  empty,
  notFound,
  loading,
  serverLoading,
  error,
  success,
};

type LottieHandlerProps = {
  type: keyof typeof LottieFilesMap;
  title: string;
  description?: string;
  hasButton?: boolean;
  actionText?: string;
  className?: string;
  titleClassName?: string;
  speed?: number;
};

const LottieHandler = ({
  type,
  title,
  description,
  hasButton = true,
  actionText,
  className,
  titleClassName,
  speed,
}: LottieHandlerProps) => {
  const lottie = LottieFilesMap[type];
  const lottieRef = useRef<LottieRefCurrentProps>(null);

  useEffect(() => {
    if (lottieRef.current && speed != null) {
      lottieRef.current.setSpeed(speed);
    }
  }, [speed]);

  return (
    <FadeInUp>
      <section className="element-center flex-col gap-2 px-4 section-margin">
        <Lottie
          lottieRef={lottieRef}
          animationData={lottie}
          className={cn("max-h-screen w-75", className)}
        />
        <h1 className={cn("h4", titleClassName)}>{title}</h1>
        {description && (
          <p
            className={`${type === "error" ? "text-destructive" : "text-muted"} text-center`}
          >
            {description}
          </p>
        )}
        {hasButton && (
          <Button asChild>
            <Link href={Routes.SHOP}>{actionText}</Link>
          </Button>
        )}
      </section>
    </FadeInUp>
  );
};

export default LottieHandler;
