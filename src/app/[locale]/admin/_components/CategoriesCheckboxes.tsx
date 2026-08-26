"use client";

import { Control, useController } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { FormMessage } from "@/components/ui/form";
import { TCategory } from "@/lib/types";

type Props = {
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any>;
  categories: TCategory[];
  label?: string;
};

const CategoriesCheckboxes = ({ name, control, categories, label }: Props) => {
  const {
    field: { value = [], onChange },
  } = useController({
    name,
    control,
  });

  const toggleCategory = (categoryId: string) => {
    if (value.includes(categoryId)) {
      onChange(value.filter((id: string) => id !== categoryId));
    } else {
      onChange([...value, categoryId]);
    }
  };

  return (
    <div className="space-y-3">
      {label && <Label>{label}</Label>}

      <div className="flex items-center flex-wrap gap-3">
        {categories?.map((category) => (
          <div key={category.id} className="flex items-center gap-2">
            <Checkbox
              checked={value.includes(category.id)}
              onCheckedChange={() => toggleCategory(category.id)}
            />
            <span>{category?.translations[0]?.title}</span>
            <FormMessage />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoriesCheckboxes;
