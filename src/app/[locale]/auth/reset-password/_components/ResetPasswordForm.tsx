"use client";
import { InputComponent } from "@/components/shared/FormComponents";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Routes } from "@/constants/enums";
import { Link, useRouter } from "@/i18n/navigation";
import { actionResetPassword } from "@/server/auth/verification";
import { resetPasswordSchema, TResetPasswordSchema } from "@/validation/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const ResetPasswordForm = () => {
  const token = useSearchParams().get("token");
  const t = useTranslations();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const form = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
      token: token ?? "",
    },
  });

  const onSubmit = (data: TResetPasswordSchema) => {
    const validation = resetPasswordSchema.safeParse(data);
    if (!validation.success) {
      toast.error(validation.error.issues[0].message);
      return;
    }
    startTransition(async () => {
      const res = await actionResetPassword(data);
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
    <>
      <Form {...form}>
        <form className="grid gap-6" onSubmit={form.handleSubmit(onSubmit)}>
          <InputComponent
            control={form.control}
            name="password"
            label={t("forms.labels.password")}
            type="password"
          />
          <InputComponent
            control={form.control}
            name="confirmPassword"
            label={t("forms.labels.confirmPassword")}
            type="password"
          />
          <input
            type="hidden"
            value={token ?? ""}
            {...form.register("token")}
          />
          <Button
            size={"lg"}
            type="submit"
            className="mt-6 text-xl font-medium"
            disabled={isPending}
          >
            {isPending ? t("forms.messages.loading") : t("auth.resetPasswordPage.submit")}
          </Button>
          <Button
            variant={"link"}
            size={"lg"}
            className="text-xl font-medium"
            asChild
          >
            <Link href={Routes.LOGIN}>{t("auth.resetPasswordPage.back")}</Link>
          </Button>
        </form>
      </Form>
    </>
  );
};

export default ResetPasswordForm;
