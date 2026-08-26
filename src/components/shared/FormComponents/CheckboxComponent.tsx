import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { Control, FieldValues, Path } from "react-hook-form";
import { cn } from "@/lib/utils";

type CheckboxProps<T extends FieldValues> = React.ComponentProps<"input"> & {
  id?: string;
  control: Control<T>;
  name: Path<T>;
  label?: string;
};

const CheckboxComponent = <T extends FieldValues>({
  id,
  name,
  label,
  control,
  className,
}: CheckboxProps<T>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="flex items-center gap-2">
          <FormControl>
            <Checkbox
              id={id}
              checked={field.value}
              onCheckedChange={field.onChange}
              className={cn("cursor-pointer", className)}
            />
          </FormControl>
          {label && (
            <FormLabel className="cursor-pointer" htmlFor={id}>
              {label}
            </FormLabel>
          )}
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default CheckboxComponent;
