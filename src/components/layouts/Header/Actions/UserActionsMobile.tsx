import { auth } from "@/auth";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { User2 } from "lucide-react";
import UserDropdown from "./UserDropdown";
import Image from "next/image";
import { cn } from "@/lib/utils";

const UserActions = async () => {
  const session = await auth();
  const user = session?.user || null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon-lg"
          className={cn(
            "relative text-foreground overflow-hidden ",
            user?.image ? "border-ring" : "dark:border-white/10",
          )}
        >
          {user?.image ? (
            <Image
              src={user.image}
              fill
              alt="Profile Image"
              className="object-cover"
            />
          ) : (
            <User2 className={"icon-nav"} />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <UserDropdown user={user} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserActions;
