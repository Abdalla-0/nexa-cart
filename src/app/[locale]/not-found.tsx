"use client";

import LottieHandler from "@/components/application/Feedback/LottieHandler/LottieHandler";
import { useTranslations } from "next-intl";

const NotFoundPage = () => {
  const t = useTranslations("notFoundPage");

  return (
    <LottieHandler
      type="notFound"
      title={t("title")}
      description={t("description")}
      actionText={t("back")}
    />
  );
};

export default NotFoundPage;
