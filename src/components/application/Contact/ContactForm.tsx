"use client";

import InputComponent from "@/components/shared/FormComponents/InputComponent";
import TextareaComponent from "@/components/shared/FormComponents/TextareaComponent";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { actionSubmitContact } from "@/server/contact/submit";
import { contactSchema, type TContactForm } from "@/validation/contact";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const ContactForm = () => {
  const t = useTranslations();

  const [isPending, startTransition] = useTransition();

  const form = useForm<TContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: TContactForm) => {
    startTransition(async () => {
      const res = await actionSubmitContact(data);
      if (res.success) {
        toast.success(t(res.message));
        form.reset();
      } else {
        toast.error(t(res.message));
      }
    });
  };

  return (
    <div className="flex-1 p-6 rounded-lg shadow-sm bg-background">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid gap-6"
          noValidate
        >
          <InputComponent
            control={form.control}
            name="name"
            label={t("forms.labels.name")}
          />
          <InputComponent
            control={form.control}
            name="email"
            label={t("forms.labels.email")}
            type="email"
          />
          <TextareaComponent
            control={form.control}
            name="message"
            label={t("forms.labels.message")}
            placeholder={t("forms.placeholders.contactMessage")}
          />
          <Button
            type="submit"
            className={"w-fit"}
            disabled={isPending}
          >
            {isPending ? t("shared.actions.loading") : t("forms.actions.send")}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default ContactForm;
