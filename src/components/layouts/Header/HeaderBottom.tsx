import React from "react";
import Navbar from "./Navbar";
import { PhoneCall } from "lucide-react";

const HeaderBottom = ({ contactPhone }: { contactPhone?: string }) => {
  return (
    <div className="max-sm:hidden bg-foreground/90 text-background py-3">
      <div className="container">
        <div className="flex items-center justify-between gap-3">
          <Navbar />
          <div className="flex items-center gap-2">
            <PhoneCall className="size-5"/>
            <span className="text-sm">{contactPhone}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderBottom;
