import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import React from "react";
import { Control, FieldValues, Path } from "react-hook-form";

type TextareaProps<T extends FieldValues> = React.ComponentProps<"textarea"> & {
  name: Path<T>;
  label?: string;
  control: Control<T>;
};

const TextareaComponent = <T extends FieldValues>({
  name,
  label,
  control,
  ...textareaProps
}: TextareaProps<T>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && <FormLabel>{label}</FormLabel>}
          <FormControl>
            <Textarea
              {...field}
              {...textareaProps}
              className="placeholder:text-muted min-h-40 resize-none border-border rounded-lg"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default TextareaComponent;
