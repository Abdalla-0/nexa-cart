"use client";
import { InputComponent } from "@/components/shared/FormComponents";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { Routes } from "@/constants/enums";
import { actionChangePassword } from "@/server/profile/change-password";
import {
  TChangePasswordSchema,
  changePasswordSchema,
} from "@/validation/profile";
import { zodResolver } from "@hookform/resolvers/zod";
import { signOut } from "next-auth/react";
import { useTranslations } from "next-intl";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const UpdatePasswordForm = () => {
  const t = useTranslations("forms");
  const [isPending, startTransition] = useTransition();

  const form = useForm({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  const onSubmit = (data: TChangePasswordSchema) => {
    startTransition(async () => {
      const res = await actionChangePassword(data);
      if (res?.success) {
        toast.success(t(res?.message));
        form.reset();
        signOut({ callbackUrl: Routes.LOGIN });
      } else {
        toast.error(t(res?.message as string));
      }
    });
  };
  return (
    <Form {...form}>
      <form className="grid gap-6" onSubmit={form.handleSubmit(onSubmit)}>
        <InputComponent
          control={form.control}
          name="currentPassword"
          label={t("labels.currentPassword")}
          type="password"
        />
        <InputComponent
          control={form.control}
          name="newPassword"
          label={t("labels.newPassword")}
          type="password"
        />
        <InputComponent
          control={form.control}
          name="confirmNewPassword"
          label={t("labels.confirmNewPassword")}
          type="password"
        />
        <Button
          size={"lg"}
          type="submit"
          className="mt-6 text-xl font-medium"
          disabled={isPending}
        >
          {t(isPending ? "messages.loading" : "actions.save")}
        </Button>
      </form>
    </Form>
  );
};

export default UpdatePasswordForm;
