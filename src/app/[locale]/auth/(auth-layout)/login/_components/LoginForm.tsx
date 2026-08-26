"use client";
import {
  CheckboxComponent,
  InputComponent,
} from "@/components/shared/FormComponents";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Routes } from "@/constants/enums";
import { Link, useRouter } from "@/i18n/navigation";
import { actionLogin } from "@/server/auth";
import { loginSchema, TLoginSchema } from "@/validation/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import SocialProviders from "../../_components/SocialProviders";

const LoginForm = ({ callbackUrl }: { callbackUrl: string }) => {
  const t = useTranslations("forms");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
  });

  const onSubmit = (data: TLoginSchema) => {
    startTransition(async () => {
      const res = await actionLogin(data);

      if (res.success) {
        form.reset();
        toast.success(t(res.message));
        const isValidCallback =
          callbackUrl.startsWith("/") && !callbackUrl.startsWith("//");
        router.push(isValidCallback ? callbackUrl : Routes.PROFILE);
        router.refresh();
      } else {
        toast.error(t(res.message));
      }
    });
  };

  return (
    <Form {...form}>
      <form className="grid gap-6" onSubmit={form.handleSubmit(onSubmit)}>
        <InputComponent
          control={form.control}
          name="email"
          label={t("labels.email")}
          type="email"
        />
        <InputComponent
          control={form.control}
          name="password"
          label={t("labels.password")}
          type="password"
        />
        <div className="flex items-center justify-between">
          <CheckboxComponent
            control={form.control}
            id="remember"
            name="remember"
            label={t("labels.remember")}
            className="rounded"
          />
          <Button
            variant={"link"}
            type="button"
            className="p-0 justify-start"
            asChild
          >
            <Link href={Routes.FORGOT_PASSWORD}>
              {t("actions.forgotPassword")}
            </Link>
          </Button>
        </div>
        <Button
          size={"lg"}
          type="submit"
          className="mt-4 text-xl font-medium"
          disabled={isPending}
        >
          {isPending ? t("actions.loading") : t("actions.login")}
        </Button>
        <SocialProviders />
        <div className="text-center">
          <span>{t("actions.dontHaveAccount")}</span> {" "}
          <Link href={Routes.REGISTER} className="font-bold">
            {t("actions.register")}
          </Link>
        </div>
      </form>
    </Form>
  );
};

export default LoginForm;
