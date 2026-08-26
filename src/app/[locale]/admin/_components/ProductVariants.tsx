/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Trash2 } from "lucide-react";
import { Control, useController } from "react-hook-form";

type Variant = {
  option: string;
  optionLabel: string;
  price: number;
  stock: number;
  discount?: number;
};

type Props = {
  name: string;
  control: Control<any>;
  label?: string;
  addBtnText?: string;
};

const ProductVariants = ({
  name,
  control,
  label,
  addBtnText = "Add Option",
}: Props) => {
  const {
    field: { value = [], onChange },
  } = useController({
    name,
    control,
  });

  const addOption = () => {
    onChange([
      ...value,
      {
        option: "",
        optionLabel: "",
        price: 0,
        stock: 0,
        discount: 0,
      },
    ]);
  };

  const removeOption = (index: number) => {
    onChange(value.filter((_: Variant, i: number) => i !== index));
  };

  const handleUpdate = (
    index: number,
    field: keyof Variant,
    newValue: string,
  ) => {
    const updated = [...value];

    updated[index] = {
      ...updated[index],
      [field]:
        field === "price" || field === "stock" || field === "discount"
          ? Number(newValue)
          : newValue,
    };

    onChange(updated);
  };

  return (
    <div className="space-y-4 border border-primary/30 p-4 rounded-xl bg-secondary/5">
      {label && (
        <Label className="text-lg font-bold text-primary">{label}</Label>
      )}

      {value.length > 0 && (
        <ul className="space-y-6 divide-y divide-muted/30">
          {value.map((item: any, index: number) => {
            return (
              <li key={index} className="space-y-4 pt-4 first:pt-0">
                <div className="grid grid-cols-2 gap-4">
                  {/* Option Value (e.g., XL, 100ml, Red, etc.) */}
                  <div className="space-y-1">
                    <Label className="text-xs">
                      Option Value (e.g. XL, 100ml, Red)
                    </Label>
                    <Input
                      type="text"
                      placeholder="e.g. XL or 100ml"
                      value={item.option || ""}
                      onChange={(e) =>
                        handleUpdate(index, "option", e.target.value)
                      }
                      className="h-10"
                    />
                  </div>

                  {/* Option Label / Title */}
                  <div className="space-y-1">
                    <Label className="text-xs">Option Name / Title</Label>
                    <Input
                      type="text"
                      placeholder="e.g. Extra Large"
                      value={item.optionLabel || ""}
                      onChange={(e) =>
                        handleUpdate(index, "optionLabel", e.target.value)
                      }
                      className="h-10"
                    />
                  </div>
                </div>

                <div className="flex gap-3 items-end animate-in fade-in slide-in-from-top-1 pb-2">
                  {/* Price */}
                  <div className="space-y-1 flex-1">
                    <Label className="text-xs">Price</Label>
                    <Input
                      type="number"
                      value={item.price ?? ""}
                      placeholder="0"
                      onChange={(e) =>
                        handleUpdate(index, "price", e.target.value)
                      }
                      className="h-10"
                    />
                  </div>

                  {/* Stock */}
                  <div className="space-y-1 flex-1">
                    <Label className="text-xs">Stock</Label>
                    <Input
                      type="number"
                      value={item.stock ?? ""}
                      placeholder="0"
                      onChange={(e) =>
                        handleUpdate(index, "stock", e.target.value)
                      }
                      className="h-10"
                    />
                  </div>

                  {/* Discount */}
                  <div className="space-y-1 flex-1">
                    <Label className="text-xs">Discount</Label>
                    <Input
                      type="number"
                      value={item.discount ?? ""}
                      placeholder="0"
                      onChange={(e) =>
                        handleUpdate(index, "discount", e.target.value)
                      }
                      className="h-10"
                    />
                  </div>

                  {/* Delete option */}
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:bg-destructive/10 mb-0.5"
                    onClick={() => removeOption(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <Button
        type="button"
        variant="outline"
        className="w-full border border-primary text-primary hover:bg-primary/5"
        onClick={addOption}
      >
        <Plus className="mr-2 h-4 w-4" />
        {addBtnText}
      </Button>
    </div>
  );
};

export default ProductVariants;
