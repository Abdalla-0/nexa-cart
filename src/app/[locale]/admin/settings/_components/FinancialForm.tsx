"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useTransition } from "react";
import { toast } from "sonner";

import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { InputComponent } from "@/components/shared/FormComponents";
import {
  financialSettingsSchema,
  TFinancialSettingsSchema,
} from "@/validation/settings";
import { actionUpdateFinancialSettings } from "@/server/settings/financial";
import SelectComponent from "@/components/shared/FormComponents/SelectComponent";
import { POPULAR_CURRENCIES } from "@/constants/data";

type Props = {
  data?: TFinancialSettingsSchema;
};

const FinancialForm = ({ data }: Props) => {
  const t = useTranslations();
  const [isPending, startTransition] = useTransition();

  const form = useForm({
    resolver: zodResolver(financialSettingsSchema),
    defaultValues: {
      deliveryFee: data?.deliveryFee ?? 100,
      freeDeliveryLimit: data?.freeDeliveryLimit ?? 0,
      taxPercentage: data?.taxPercentage ?? 0,
      currencyCode: data?.currencyCode ?? "EGP",
    },
  });

  const onSubmit = (values: TFinancialSettingsSchema) => {
    startTransition(async () => {
      const res = await actionUpdateFinancialSettings(values);

      if (res.success) {
        toast.success(t(res.message));
      } else {
        toast.error(t(res.message));
      }
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-card p-6 rounded-xl border shadow-sm space-y-4">
          <h3 className="text-lg font-semibold border-b pb-2">
            {t("settings.financial.title")}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputComponent
              control={form.control}
              name="deliveryFee"
              type="number"
              label={t("settings.forms.labels.deliveryFee")}
              placeholder="100"
            />

            <InputComponent
              control={form.control}
              name="freeDeliveryLimit"
              type="number"
              label={t("settings.forms.labels.freeDeliveryLimit")}
            />
            <InputComponent
              control={form.control}
              name="taxPercentage"
              type="number"
              label={t("settings.forms.labels.taxPercentage")}
              placeholder="14"
            />
            <SelectComponent
              control={form.control}
              name="currencyCode"
              label={t("settings.forms.labels.currencyCode")}
              options={POPULAR_CURRENCIES}
              triggerClassName="w-full bg-black/50"
            />
          </div>
        </div>

        <Button size="lg" type="submit" className="w-full" disabled={isPending}>
          {t(isPending ? "shared.messages.loading" : "shared.actions.save")}
        </Button>
      </form>
    </Form>
  );
};

export default FinancialForm;
