"use client";

import { FormField, FormMessage } from "@/components/ui/form";
import { CameraIcon } from "lucide-react";
import Image from "next/image";
import { Control, FieldValues, Path } from "react-hook-form";

type UploadImageProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  label?: string;
  showImage?: boolean;
  currentImage?: string | null;
};

const UploadImage = <T extends FieldValues>({
  control,
  name,
  currentImage,
  label,
}: UploadImageProps<T>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field: { onChange, value } }) => {
        const displayImage =
          (value as unknown) instanceof File
            ? URL.createObjectURL(value)
            : value || currentImage;

        return (
          <div className="group mx-auto md:mx-0 relative size-50 overflow-hidden rounded-full element-center shrink-0 border-2 border-muted">
            {displayImage && (
              <Image
                src={displayImage}
                alt="Profile Image"
                fill
                className="object-contain"
                priority
              />
            )}

            <div className="absolute inset-0 bg-black/40 element-center">
              <label
                htmlFor={`${name}-upload`}
                className="cursor-pointer element-center flex-col gap-1 text-white size-full"
              >
                <CameraIcon className="size-8" />
                <span className="text-xs font-medium">{label}</span>
              </label>
              <input
                type="file"
                accept="image/*"
                id={`${name}-upload`}
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    onChange(file);
                  }
                }}
              />
            </div>
            <FormMessage className="absolute bottom-2 bg-red-500 text-white text-[10px] px-2 py-0.5 rounded" />
          </div>
        );
      }}
    />
  );
};

export default UploadImage;
