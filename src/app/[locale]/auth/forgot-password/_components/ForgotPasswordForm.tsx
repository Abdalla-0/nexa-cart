"use client";
import { InputComponent } from "@/components/shared/FormComponents";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Routes } from "@/constants/enums";
import { Link, useRouter } from "@/i18n/navigation";
import { actionForgotPassword } from "@/server/auth";
import { forgotPasswordSchema, TForgotPasswordSchema } from "@/validation/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const ForgotPasswordForm = () => {
  const t = useTranslations();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const form = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (data: TForgotPasswordSchema) => {
    const validation = forgotPasswordSchema.safeParse(data);
    if (!validation.success) {
      toast.error(validation.error.issues[0].message);
      return;
    }
    startTransition(async () => {
      const res = await actionForgotPassword(data);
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
          name="email"
          label={t("forms.labels.email")}
          type="email"
        />
        <Button
          size={"lg"}
          type="submit"
          className="mt-6 text-xl font-medium"
          disabled={isPending}
        >
          {isPending ? t("forms.messages.loading") : t("auth.forgotPasswordPage.submit")}
        </Button>
        <Button
          variant={"link"}
          size={"lg"}
          className="text-xl font-medium"
          asChild
        >
          <Link href={Routes.LOGIN}>{t("auth.forgotPasswordPage.back")}</Link>
        </Button>
      </form>
    </Form>
  );
};

export default ForgotPasswordForm;
