"use client";

import LottieHandler from "@/components/application/Feedback/LottieHandler/LottieHandler";
import { useTranslations } from "next-intl";

const NotFoundComponent = () => {
  const t = useTranslations("notFound");

  return <LottieHandler type="notFound" title={t("title")} />;
};

export default NotFoundComponent;
