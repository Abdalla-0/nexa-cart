import { MapPin, Mail, Phone } from "lucide-react";

type InfoItem = {
  icon: React.ReactNode;
  lines: string[];
};

type Props = {
  address?: string[];
  emails?: string[];
  phones?: string[];
};

const ContactInfo = ({ address, emails, phones }: Props) => {
  const items: InfoItem[] = [
    {
      icon: <MapPin size={40} strokeWidth={1.5} />,
      lines: address ?? ["Sohag, Arab Republic of Egypt"],
    },
    {
      icon: <Mail size={40} strokeWidth={1.5} />,
      lines: emails ?? ["abdalla.ateff0@gmail.com", "abdalla.ateff0@gmail.com"],
    },
    {
      icon: <Phone size={40} strokeWidth={1.5} />,
      lines: phones ?? ["+(20) 111-812-5994", "+(20) 111-812-5994"],
    },
  ];

  return (
    <div className="flex flex-col md:w-1/3 divide-y divide-border rounded-lg bg-background shadow-sm px-6">
      {items.map((item, index) => (
        <div
          key={index}
          className="flex flex-col items-center gap-3 text-center p-6 md:py-8"
        >
          <span className="text-primary">{item.icon}</span>
          <div>
            {item.lines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactInfo;
