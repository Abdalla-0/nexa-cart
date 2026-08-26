import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Routes } from "@/constants/enums";

type Props = {
  url?: string;
  className?: string;
};
const Logo = ({ className, url }: Props) => {
  return (
    <Link href={Routes.ROOT} className="block shrink-0">
      <Image
        src={url || "/logo.png"}
        alt="Logo"
        width={70}
        height={70}
        className={className}
        priority
      />
    </Link>
  );
};

export default Logo;
