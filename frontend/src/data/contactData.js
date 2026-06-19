import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaLocationDot,
  FaPhone,
} from "react-icons/fa6";

const contactData = [
  {
    label: "Email",
    value: "shreyadmane311@gmail.com",
    href: "mailto:shreyadmane311@gmail.com",
    icon: FaEnvelope,
  },
  {
    label: "Phone",
    value: "+91 7420804495",
    href: "tel:+917420804495",
    icon: FaPhone,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/shreya-mane",
    href: "https://linkedin.com/in/shreya-mane",
    icon: FaLinkedin,
  },
  {
    label: "GitHub",
    value: "github.com/ShreyadMane",
    href: "https://github.com/ShreyadMane",
    icon: FaGithub,
  },
  {
    label: "Location",
    value: "India",
    href: "#",
    icon: FaLocationDot,
  },
];

export default contactData;
