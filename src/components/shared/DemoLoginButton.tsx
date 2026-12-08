"use client";

import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { DEMO_EMAIL, DEMO_PASSWORD } from "@/constants/variables";
import { cn } from "@/lib/utils";
import { signIn } from "next-auth/react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";
type Props = {
  className?: string;
};
export function DemoLoginButton({ className }: Props) {
  const t = useTranslations("demo");
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleDemoLogin = async () => {
    setLoading(true);
    try {
      const res = await signIn("credentials", {
        email: DEMO_EMAIL,
        password: DEMO_PASSWORD,
        redirect: false,
      });
      console.log("DEMO SIGNIN RESULT:", res);

      if (res?.ok && !res?.error) {
        router.push(Routes.ADMIN_PRODUCTS);
        router.refresh();
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      onClick={handleDemoLogin}
      disabled={loading}
      size={"sm"}
      className={cn(
        "border-accent text-accent hover:text-foreground hover:bg-accent",
        className,
      )}
    >
      {t("loginButton")}
    </Button>
  );
}
