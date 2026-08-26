import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Control, FieldValues, Path } from "react-hook-form";
import { cn } from "@/lib/utils";
import React from "react";

type RadioOption = {
  id: string;
  label: string;
  icon?: React.ReactNode;
};

type RadioGroupProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  options: RadioOption[];
  label?: string;
  labelClassName?: string;
  containerClassName?: string;
  itemClassName?: string;
};

const RadioGroupComponent = <T extends FieldValues>({
  control,
  name,
  options,
  label,
  labelClassName,
  containerClassName,
  itemClassName,
}: RadioGroupProps<T>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="space-y-3">
          {label && <FormLabel className="text-base">{label}</FormLabel>}
          <FormControl>
            <RadioGroup
              onValueChange={field.onChange}
              value={field.value}
              className={cn("flex flex-col gap-3", containerClassName)}
            >
              {options.map((option) => (
                <FormItem
                  key={option.id}
                  className={cn(
                    "flex items-center gap-3 space-y-0 px-3 border rounded-lg cursor-pointer transition-colors hover:bg-muted/10 has-checked:border-primary has-checked:bg-primary/5",
                    itemClassName,
                  )}
                >
                  <FormControl>
                    <RadioGroupItem value={option.id} id={option.id} />
                  </FormControl>

                  {option.icon && (
                    <div className="text-muted-foreground flex items-center justify-center">
                      {option.icon}
                    </div>
                  )}

                  <FormLabel
                    htmlFor={option.id}
                    className={cn(
                      "cursor-pointer font-medium flex-1",
                      labelClassName,
                    )}
                  >
                    {option.label}
                  </FormLabel>
                </FormItem>
              ))}
            </RadioGroup>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default RadioGroupComponent;
