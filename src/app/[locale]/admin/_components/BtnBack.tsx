"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "@/i18n/navigation";
import { ArrowRightCircle } from "lucide-react";

const BackButton = ({
  title,
  isPending,
}: {
  title: string;
  isPending: boolean;
}) => {
  const router = useRouter();

  return (
    <Button
      size={"lg"}
      type="button"
      className=" text-xl font-medium w-full"
      disabled={isPending}
      variant={"secondary"}
      onClick={() => router.back()}
    >
      {title} <ArrowRightCircle className="rtl:rotate-180" />
    </Button>
  );
};

export default BackButton;
