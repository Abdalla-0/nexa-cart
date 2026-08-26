import FadeInUp from "@/components/application/Animation/FadeInUp";
import ContactUs from "@/components/application/Sections/ContactUs";
import { getContactSettings } from "@/server/settings/homePage";
import { getLocale, getTranslations } from "next-intl/server";
import MapImg from "@/assets/images/shared/map.png";
import Image from "next/image";
// meta data
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const t = await getTranslations({ locale, namespace: "Metadata" });

  return {
    title: t("contact.title"),
    description: t("contact.description"),
  };
}

const ContactUsPage = async () => {
  const locale = await getLocale();
  const contact = await getContactSettings(locale);
  return (
    <FadeInUp>
      <ContactUs data={contact} />
      <Image
        src={MapImg}
        alt="Map"
        width={1920}
        height={400}
        className="object-contain mt-10 -mb-15"
      />
    </FadeInUp>
  );
};

export default ContactUsPage;
