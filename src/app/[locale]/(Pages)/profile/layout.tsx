import { auth } from "@/auth";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { User2 } from "lucide-react";
import Image from "next/image";
import NavMenu from "./_components/NavMenu";
import ProfileBreadcrumb from "./_components/ProfileBreadcrumb";

const ProfileLayout = async ({ children }: { children: React.ReactNode }) => {
  const session = await auth();
  return (
    <div className="section-margin max-w-300 mx-auto">
      <div className="container">
        <SidebarProvider className="gap-6">
          <Sidebar className="md:relative border border-border h-auto rounded-lg overflow-hidden">
            <SidebarHeader className="p-4 mb-4 border-b border-border">
              <div className="element-center flex-col gap-3">
                <div className="relative element-center size-20 rounded-full bg-muted/10 overflow-hidden border border-border">
                  {session?.user.image ? (
                    <Image
                      src={session.user.image}
                      fill
                      alt="Profile Image"
                      className="object-cover"
                    />
                  ) : (
                    <User2 size={32} />
                  )}
                </div>
                <div className="text-center">
                  <h6 className="line-clamp-1">{session?.user.name}</h6>
                  <span className="line-clamp-1">{session?.user.email}</span>
                </div>
              </div>
            </SidebarHeader>
            <NavMenu />
          </Sidebar>
          <SidebarInset>
            <header className="flex shrink-0 items-center gap-2 mb-6">
              <SidebarTrigger className="-ml-1 md:hidden" />
              <Separator
                orientation="vertical"
                className="mr-2 data-[orientation=vertical]:h-4 md:hidden"
              />
              <ProfileBreadcrumb />
            </header>
            <section>{children}</section>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </div>
  );
};

export default ProfileLayout;
