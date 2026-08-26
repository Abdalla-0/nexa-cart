import { HeaderMobile, HeaderTop, HeaderBottom, HeaderMiddle } from ".";

type Props = {
  logoUrl?: string;
  contactPhone?: string;
};
const Header = ({ logoUrl, contactPhone }: Props) => {
  return (
    <header className="max-sm:fixed max-sm:top-0 max-sm:left-0 max-sm:w-full max-sm:z-50 max-sm:bg-background max-sm:shadow-sm">
      <div className="flex flex-col">
        {/* Header Top  */}
        <HeaderTop />

        {/* Header Middle  */}
        <HeaderMiddle logoUrl={logoUrl} />

        {/* Header Bottom  */}
        <HeaderBottom contactPhone={contactPhone} />

        {/* Header Mobile  */}
        <HeaderMobile />
      </div>
    </header>
  );
};

export default Header;
