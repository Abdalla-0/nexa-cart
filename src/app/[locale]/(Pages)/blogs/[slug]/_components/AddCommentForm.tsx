"use client";
import { InputComponent } from "@/components/shared/FormComponents";
import TextareaComponent from "@/components/shared/FormComponents/TextareaComponent";
import CheckboxComponent from "@/components/shared/FormComponents/CheckboxComponent";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { actionAddComment } from "@/server/articles-comments/add";
import { commentSchema, TComment } from "@/validation/comment";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useEffect, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

type Props = {
  articleId: string;
  articleSlug: string;
};

const REMEMBER_KEY = "commentRememberedInfo";

const AddCommentForm = ({ articleId, articleSlug }: Props) => {
  const t = useTranslations();
  const [isPending, startTransition] = useTransition();

  const form = useForm<TComment>({
    resolver: zodResolver(commentSchema),
    defaultValues: {
      name: "",
      email: "",
      content: "",
      remember: false,
    },
  });

  useEffect(() => {
    const saved = localStorage.getItem(REMEMBER_KEY);
    if (saved) {
      const { name, email } = JSON.parse(saved);
      form.setValue("name", name);
      form.setValue("email", email);
      form.setValue("remember", true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit = (data: TComment) => {
    startTransition(async () => {
      const res = await actionAddComment(data, articleId, articleSlug);

      if (res.success) {
        toast.success(t(res.message));

        if (data.remember) {
          localStorage.setItem(
            REMEMBER_KEY,
            JSON.stringify({ name: data.name, email: data.email }),
          );
        } else {
          localStorage.removeItem(REMEMBER_KEY);
        }

        form.reset({
          name: data.remember ? data.name : "",
          email: data.remember ? data.email : "",
          content: "",
          remember: data.remember,
        });
      } else {
        toast.error(t(res.message));
      }
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <InputComponent
            control={form.control}
            name="name"
            label={t("forms.labels.name")}
          />
          <InputComponent
            control={form.control}
            name="email"
            type="email"
            label={t("forms.labels.email")}
          />
        </div>

        <TextareaComponent
          control={form.control}
          name="content"
          label={t("forms.labels.message")}
          placeholder={t("blogPage.article.commentPlaceholder")}
        />

        <CheckboxComponent
          control={form.control}
          name="remember"
          label={t("blogPage.article.rememberMe")}
        />

        <Button
          type="submit"
          disabled={isPending}
          className="w-fit rounded-full px-6"
        >
          {t(
            isPending
              ? "shared.actions.loading"
              : "blogPage.article.postComment",
          )}
        </Button>
      </form>
    </Form>
  );
};

export default AddCommentForm;
