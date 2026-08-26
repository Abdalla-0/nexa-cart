"use client";

import { Button } from "@/components/ui/button";
import { FormField, FormMessage } from "@/components/ui/form";
import { GalleryItem } from "@/lib/types";
import { Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Control, FieldValues, Path } from "react-hook-form";

interface UploadImagesProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
}

export default function UploadImages<T extends FieldValues>({
  control,
  name,
}: UploadImagesProps<T>) {
  const t = useTranslations("forms");
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        const items = (field.value as GalleryItem[]) ?? [];

        const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          const files = Array.from(e.target.files || []);
          if (!files.length) return;

          const newItems: GalleryItem[] = files.map((file, index) => ({
            id: crypto.randomUUID(),
            file,
            url: URL.createObjectURL(file),
            order: items.length + index + 1,
          }));

          field.onChange([...items, ...newItems]);
          e.target.value = "";
        };

        const removeItem = (id: string) => {
          field.onChange(items.filter((item) => item.id !== id));
        };

        const handleOrderChange = (id: string, newOrder: number) => {
          field.onChange(
            items.map((item) =>
              item.id === id ? { ...item, order: newOrder } : item,
            ),
          );
        };

        return (
          <div className="w-full space-y-4">
            <p className="text-sm font-medium">{t("labels.gallery")}</p>
            <label
              htmlFor="multi-upload"
              className="border-2 border-border bg-muted/30 rounded-xl w-full h-24 flex flex-col items-center justify-center cursor-pointer hover:border-primary transition"
            >
              <span className="text-sm text-muted-foreground font-medium">
                {t("placeholders.gallery")}
              </span>
              <input
                id="multi-upload"
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleFileChange}
              />
            </label>

            {items.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {items.map((item) => (
                  <div key={item.id} className="space-y-1.5">
                    <div className="relative w-full aspect-square bg-muted rounded-lg overflow-hidden group border border-border">
                      <Image
                        src={item.url}
                        alt="Gallery Preview"
                        fill
                        className="object-cover"
                      />
                      <Button
                        type="button"
                        size="icon"
                        variant="destructive"
                        onClick={() => removeItem(item.id)}
                        className="absolute top-2 right-2 size-7 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>

                    <input
                      type="number"
                      placeholder="Orders"
                      value={item.order || ""}
                      onChange={(e) =>
                        handleOrderChange(
                          item.id,
                          parseInt(e.target.value) || 0,
                        )
                      }
                      className="h-8 w-full rounded-md border bg-background px-2 text-xs"
                    />
                  </div>
                ))}
              </div>
            )}

            <FormMessage />
          </div>
        );
      }}
    />
  );
}
