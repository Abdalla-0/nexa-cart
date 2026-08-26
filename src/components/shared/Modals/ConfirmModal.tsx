"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";
import { useTranslations } from "next-intl";

type Props = {
  title: string;
  description: string;
  onConfirm: () => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  isPending?: boolean;
  variant?: "destructive" | "default";
};

export function ConfirmModal({
  title,
  description,
  onConfirm,
  open,
  setOpen,
  isPending,
  variant = "destructive",
}: Props) {
  const t = useTranslations("shared.actions");

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-100">
        <DialogHeader className="flex flex-col items-center gap-2">
          <div
            className={`p-3 rounded-full ${variant === "destructive" ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"}`}
          >
            <AlertTriangle size={28} />
          </div>
          <DialogTitle className="text-xl text-center">{title}</DialogTitle>
          <DialogDescription className="text-center">
            {description}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="flex flex-row gap-3 sm:justify-center mt-2">
          <Button
            type="button"
            variant="outline"
            className="flex-1 rounded-full"
            onClick={() => setOpen(false)}
            disabled={isPending}
          >
            {t("cancel")}
          </Button>
          <Button
            type="button"
            variant={variant}
            className="flex-1 rounded-full"
            onClick={onConfirm}
            disabled={isPending}
          >
            {isPending
              ? t("loading")
              : t(variant === "destructive" ? "delete" : "confirm")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
