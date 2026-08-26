import Logo from "@/components/application/Logo";
import { Button } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
import { Link } from "@/i18n/navigation";
import { Github, Linkedin, Mail, MessageCircle, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
type Props = {
  logoUrl?: string;
  phone?: string;
  email?: string;
};
const Footer = ({ logoUrl, phone, email }: Props) => {
  const t = useTranslations();
  const footer = "footer";
  const pages = "shared.pages";

  const footerSections = [
    {
      title: `${footer}.sections.quickLinks`,
      links: [
        { name: `${pages}.home`, href: Routes.ROOT },
        { name: `${pages}.shop`, href: Routes.SHOP },
        { name: `${pages}.blogs`, href: Routes.BLOGS },
        { name: `${pages}.about`, href: Routes.ABOUT },
      ],
    },
  ];
  return (
    <div className="section-margin">
      <Newsletter />
      <footer className="p-4 md:p-10 bg-foreground text-background">
        <div className="container">
          <div className="grid gap-6">
            <div className="grid md:grid-cols-3 gap-10">
              {/* Logo & Description */}
              <div className="grid gap-4">
                <Logo url={logoUrl} />
                <p>{t(`${footer}.description`)}</p>
              </div>
              {/* Quick Links */}
              {footerSections.map((section, index) => (
                <div key={index} className="grid md:justify-center gap-4">
                  <h3 className="text-primary text-xl">{t(section.title)}</h3>
                  <ul className="grid gap-3">
                    {section.links.map((link, index) => (
                      <li key={index}>
                        <Link
                          href={link.href}
                          className="transition-all hover:text-primary"
                        >
                          {t(link.name)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Customer Support */}
              <div className="grid md:justify-center gap-4">
                <h3 className="text-primary text-xl">
                  {t(`${footer}.sections.customerSupport`)}
                </h3>
                <ul className="grid gap-4">
                  {/* التليفون */}
                  {phone && (
                    <li className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-full">
                        <Phone className="w-4 h-4 text-primary" />
                      </div>
                      <a
                        href={`tel:${phone}`}
                        className="dir-ltr hover:text-primary transition-all"
                      >
                        {phone}
                      </a>
                    </li>
                  )}

                  {/* الإيميل */}
                  {email && (
                    <li className="flex items-center gap-3">
                      <div className="bg-primary/10 p-2 rounded-full">
                        <Mail className="w-4 h-4 text-primary" />
                      </div>
                      <a
                        href={`mailto:${email}`}
                        className="hover:text-primary transition-all break-all"
                      >
                        {email}
                      </a>
                    </li>
                  )}

                  {/* رابط تواصل معنا */}
                  <li>
                    <Link
                      href={Routes.CONTACT || "#"}
                      className="flex items-center gap-3 hover:text-primary transition-all"
                    >
                      <div className="bg-primary/10 p-2 rounded-full">
                        <MessageCircle className="w-4 h-4 text-primary" />
                      </div>
                      {t(`${footer}.links.contact`)}
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="text-center border-t border-solid border-muted/50 dark:border-muted/20 pt-4">
              &copy; {t(`${footer}.copyright.copyright`)} 2026,{" "}
              {t(`${footer}.copyright.rights`)}{" "}
              <span className="text-primary h6">
                {t(`${footer}.copyright.brand`)}
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;

export const Newsletter = () => {
  const t = useTranslations("newsletter");
  const socials = [
    {
      href: "https://www.linkedin.com/in/abdalla-atef/",
      icon: <Linkedin />,
    },
    {
      href: "https://github.com/Abdalla-0",
      icon: <Github />,
    },
  ];
  return (
    <section className="bg-surface p-6 md:p-10">
      <div className="container">
        <div className="grid lg:grid-cols-9 gap-4 md:gap-10">
          <div className="col-span-4 space-y-1">
            <h3 className="text-lg">{t("title")}</h3>
            <p className="text-muted">{t("description")}</p>
          </div>
          <div className="col-span-5 flex flex-col sm:flex-row sm:items-center gap-4 md:gap-10">
            {/* email address  */}
            <div className="relative flex items-center w-full border border-border rounded-full overflow-hidden bg-background focus-within:ring-1 focus-within:ring-primary">
              {/* input */}
              <input
                type="email"
                placeholder={t("placeholder") || "Enter your email"}
                className="w-full bg-transparent px-10 sm:py-2.5 text-sm text-foreground outline-none placeholder:text-sm"
              />

              <Button className="self-stretch h-auto rounded-s-none rounded-e-full">
                {t("search") || "Search"}
              </Button>
            </div>
            {/* socials */}
            <div className="flex items-center gap-4">
              {socials.map((social, index) => (
                <Button key={index} asChild size={"icon"}>
                  <Link key={index} href={social.href}>
                    {social.icon}
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
