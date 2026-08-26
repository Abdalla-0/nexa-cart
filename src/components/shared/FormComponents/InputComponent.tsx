import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff } from "lucide-react";
import React from "react";
import { Control, FieldValues, Path } from "react-hook-form";

type InputProps<T extends FieldValues> = React.ComponentProps<"input"> & {
  name: Path<T>;
  label?: string;
  control: Control<T>;
  type?: string;
};

const InputComponent = <T extends FieldValues>({
  name,
  label,
  type = "text",
  control,
  ...inputProps
}: InputProps<T>) => {
  const [show, setShow] = React.useState(false);
  const isPassword = type === "password";

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && <FormLabel>{label}</FormLabel>}
          <div className="relative">
            <FormControl>
              <Input
                {...field}
                {...inputProps}
                type={isPassword ? (show ? "text" : "password") : type}
                className="placeholder:text-muted"
              />
            </FormControl>
            {isPassword && (
              <button
                onClick={() => setShow((prev) => !prev)}
                type="button"
                className="absolute end-4 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            )}
          </div>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default InputComponent;
