"use client";
import { InputComponent } from "@/components/shared/FormComponents";
import UploadImage from "@/components/shared/FormComponents/UploadImage";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { actionUpdateInfo } from "@/server/profile";
import { TUpdateInfoSchema, updateInfoSchema } from "@/validation/profile";
import { zodResolver } from "@hookform/resolvers/zod";
import { Session } from "next-auth";
import { useSession } from "next-auth/react";
import { useTranslations } from "next-intl";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const UpdateProfileInfoForm = ({ user }: { user: Session["user"] }) => {
  const t = useTranslations();
  const [isPending, startTransition] = useTransition();
  const { update } = useSession();

  const form = useForm({
    resolver: zodResolver(updateInfoSchema),
    defaultValues: {
      image: user.image ?? null,
      name: user.name ?? "",
      phone: user.phone ?? "",
    },
  });

  const onSubmit = (data: TUpdateInfoSchema) => {
    startTransition(async () => {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("phone", data.phone || "");

      if (data.image instanceof File) {
        formData.append("image", data.image);
      } else if (typeof data.image === "string") {
        formData.append("image", data.image);
      }

      const res = await actionUpdateInfo(formData);
      if (res.success) {
        toast.success(t(res.message));
        await update({
          ...user,
          name: res.user?.name,
          phone: res.user?.phone,
          image: res.user?.image,
        });
      } else {
        toast.error(t(res.message));
      }
    });
  };
  return (
    <Form {...form}>
      <form className="grid gap-6" onSubmit={form.handleSubmit(onSubmit)}>
        <UploadImage
          control={form.control}
          name="image"
          label={t("forms.labels.image")}
        />
        <InputComponent
          control={form.control}
          name="name"
          label={t("forms.labels.name")}
        />
        <InputComponent
          control={form.control}
          name="phone"
          label={t("forms.labels.phone")}
          type="tel"
        />
        <Button
          size={"lg"}
          type="submit"
          className="mt-6 text-xl font-medium"
          disabled={isPending}
        >
          {t(isPending ? "shared.messages.loading" : "shared.actions.save")}
        </Button>
      </form>
    </Form>
  );
};

export default UpdateProfileInfoForm;
