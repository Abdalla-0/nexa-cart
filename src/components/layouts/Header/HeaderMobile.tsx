import { auth } from "@/auth";
import { actionGetWishlistCount } from "@/server/wishlist/get";
import CartHeader from "./Actions/CartHeader";
import UserActionsMobile from "./Actions/UserActionsMobile";
import WishlistHeader from "./Actions/WishlistHeader";
const HeaderMobile = async () => {
  const session = await auth();
  const userId = session?.user?.id;
  const wishlistCount = userId ? await actionGetWishlistCount(userId) : 0;
  return (
    <header className="sm:hidden fixed bottom-0 left-0 w-full py-4 px-6 bg-card shadow-t-lg z-20">
      <div className="flex items-center justify-between gap-4">
        <CartHeader />
        <WishlistHeader wishlistCount={wishlistCount} />
        <UserActionsMobile />
      </div>
    </header>
  );
};

export default HeaderMobile;
