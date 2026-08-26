"use client";
import { InputComponent } from "@/components/shared/FormComponents";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Routes } from "@/constants/enums";
import { Link, useRouter } from "@/i18n/navigation";
import { actionRegister } from "@/server/auth";
import { registerSchema, TRegisterSchema } from "@/validation/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import SocialProviders from "../../_components/SocialProviders";

const RegisterForm = () => {
  const t = useTranslations("forms");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const form = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (data: TRegisterSchema) => {
    startTransition(async () => {
      const res = await actionRegister(data);
      if (res.success) {
        toast.success(t(res.message));
        form.reset();
      } else {
        toast.error(t(res.message));
      }
    });

    router.push(Routes.LOGIN);
  };

  return (
    <Form {...form}>
      <form className="grid gap-6" onSubmit={form.handleSubmit(onSubmit)}>
        <InputComponent
          control={form.control}
          name="name"
          label={t("labels.name")}
        />
        <InputComponent
          control={form.control}
          name="email"
          label={t("labels.email")}
          type="email"
        />
        <InputComponent
          control={form.control}
          name="phone"
          label={t("labels.phone")}
          type="tel"
        />
        <InputComponent
          control={form.control}
          name="password"
          label={t("labels.password")}
          type="password"
        />
        <InputComponent
          control={form.control}
          name="confirmPassword"
          label={t("labels.confirmPassword")}
          type="password"
        />
        <Button
          size={"lg"}
          type="submit"
          className="mt-4 text-xl font-medium"
          disabled={isPending}
        >
          {isPending ? t("messages.loading") : t("actions.submit")}
        </Button>
        <SocialProviders />
        <div className="text-center">
          <span>{t("actions.alreadyHaveAccount")}</span>{" "}
          <Link href={Routes.LOGIN} className="font-bold">
            {t("actions.login")}
          </Link>
        </div>
      </form>
    </Form>
  );
};

export default RegisterForm;
