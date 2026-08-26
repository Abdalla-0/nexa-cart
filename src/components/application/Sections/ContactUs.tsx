"use client";

import ContactForm from "@/components/application/Contact/ContactForm";
import ContactInfo from "@/components/application/Contact/ContactInfo";
import SectionHeader from "@/components/shared/Text/SectionHeader";
import { THomePageSettings } from "@/lib/types";
import { useTranslations } from "next-intl";
type Props = {
  data: THomePageSettings["contact"];
};
const ContactUs = ({ data }: Props) => {
  const t = useTranslations("shared.contact");

  return (
    <section className="section-margin">
      <div className="container">
        <SectionHeader
          tag="h2"
          title={data?.title || t("title")}
          description={data?.description || t("description")}
          containerClassName="max-w-xl"
          className="mb-6"
        />
        <div className="flex flex-col md:flex-row gap-6">
          {/* information  */}
          <ContactInfo />
          {/* contact form  */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
