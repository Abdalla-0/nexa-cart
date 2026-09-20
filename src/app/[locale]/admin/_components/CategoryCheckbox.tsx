"use client";

import { Control, useController } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { FormMessage } from "@/components/ui/form";
import { TArticleCategory } from "@/lib/types";

type Props = {
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any>;
  categories: TArticleCategory[];
  label?: string;
};

const CategoryCheckbox = ({ name, control, categories, label }: Props) => {
  const {
    field: { value, onChange },
  } = useController({
    name,
    control,
  });

  const selectCategory = (categoryId: string) => {
    // لو نفس الفئة اتضغطت تاني، نلغي الاختيار (رجوع لـ null)
    // غير كده، نستبدل القيمة القديمة بالجديدة مباشرة (مش نضيفها لمصفوفة)
    onChange(value === categoryId ? null : categoryId);
  };

  return (
    <div className="space-y-3">
      {label && <Label>{label}</Label>}

      <div className="flex items-center flex-wrap gap-3">
        {categories?.map((category) => (
          <div key={category.id} className="flex items-center gap-2">
            <Checkbox
              checked={value === category.id}
              onCheckedChange={() => selectCategory(category.id)}
            />
            <span>{category?.translations[0]?.title}</span>
          </div>
        ))}
      </div>
      <FormMessage />
    </div>
  );
};

export default CategoryCheckbox;
