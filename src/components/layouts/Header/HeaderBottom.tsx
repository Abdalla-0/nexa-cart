import React from "react";
import Navbar from "./Navbar";
import { DemoLoginButton } from "@/components/shared/DemoLoginButton";

const HeaderBottom = () => {
  return (
    <div className="max-sm:hidden bg-foreground/90 text-background py-3">
      <div className="container">
        <div className="flex items-center justify-between gap-3">
          <Navbar />
          <DemoLoginButton />
        </div>
      </div>
    </div>
  );
};

export default HeaderBottom;
