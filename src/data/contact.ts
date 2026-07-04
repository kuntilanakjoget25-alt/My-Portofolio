import type { ContactChannel } from "@/types";

export const contactChannels: ContactChannel[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    description: "Fastest way to reach me.",
    value: "+62 822-2932-8140",
    href: "https://wa.me/6282229328140",
    actionLabel: "Open Chat",
    copyValue: "+62 822-2932-8140",
    available: true,
  },
  {
    id: "email",
    label: "Email",
    description: "For business inquiries and collaborations.",
    value: "revaldidavasaputra@gmail.com",
    href: "mailto:revaldidavasaputra@gmail.com",
    actionLabel: "Send Email",
    copyValue: "revaldidavasaputra@gmail.com",
    available: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    description: "Follow my latest projects and updates.",
    value: "Coming soon",
    href: null,
    actionLabel: "Coming Soon",
    copyValue: "",
    available: false,
  },
  {
    id: "github",
    label: "GitHub",
    description: "Explore my source code and open-source projects.",
    value: "Coming soon",
    href: null,
    actionLabel: "Coming Soon",
    copyValue: "",
    available: false,
  },
];

export const siteConfig = {
  name: "Revaldi Dava Saputra",
  brand: "REVALDI.OS",
  motto: "Building Experiences. Not Just Websites.",
  roles: [
    "Frontend Developer",
    "Creative Web Developer",
    "UI / UX Enthusiast",
    "Network Engineer",
    "Arduino Enthusiast",
  ],
  description:
    "I build modern, interactive, and high-performance digital experiences with a focus on clean design, smooth animation, and intuitive user interfaces.",
  email: "revaldidavasaputra@gmail.com",
  whatsapp: "+62 822-2932-8140",
  location: "Surabaya, East Java, Indonesia",
  version: "REVALDI.OS V2",
};
