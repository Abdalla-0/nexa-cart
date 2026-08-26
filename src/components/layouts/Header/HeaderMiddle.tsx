import Logo from "@/components/application/Logo";
import SearchHeader from "./Actions/SearchHeader";
import WishlistHeader from "./Actions/WishlistHeader";
import Cart from "./Actions/CartHeader";
import { Separator } from "@/components/ui/separator";
import { actionGetWishlistCount } from "@/server/wishlist/get";
import { auth } from "@/auth";
import LocaleSwitcher from "@/components/shared/Togglers/LocaleSwitcher";
import { ThemeToggler } from "@/components/shared/Togglers/ThemeToggler";
import MobileMenu from "./MobileMenu";
type Props = {
  logoUrl?: string;
};
const HeaderMiddle = async ({ logoUrl }: Props) => {
  const session = await auth();
  const userId = session?.user?.id;
  const wishlistCount = userId ? await actionGetWishlistCount(userId) : 0;
  return (
    <div className="container">
      <div className="flex items-center justify-between max-sm:flex-wrap gap-y-1 gap-x-3 pb-2 pt-1 sm:py-3">
        {/* logo  */}
        <Logo url={logoUrl} />
        {/* search  */}
        <SearchHeader />
        <div className="hidden sm:flex items-center gap-4">
          <WishlistHeader wishlistCount={wishlistCount} />
          <Separator orientation="vertical" className="h-6! ms-1.5" />
          <Cart />
        </div>
        {/* actions  */}
        <div className="flex items-center gap-3 sm:hidden">
          <LocaleSwitcher />
          <ThemeToggler />
          <MobileMenu />
        </div>
      </div>
    </div>
  );
};

export default HeaderMiddle;
