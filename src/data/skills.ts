import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    icon: "frontend",
    items: [
      { name: "React", percentage: 90 },
      { name: "Next.js", percentage: 85 },
      { name: "TypeScript", percentage: 80 },
      { name: "Tailwind CSS", percentage: 95 },
      { name: "CSS3", percentage: 90 },
      { name: "Glassmorphism", percentage: 90 },
    ],
  },
  {
    id: "networking",
    title: "Networking",
    icon: "networking",
    items: [
      { name: "LAN", percentage: 90 },
      { name: "WAN", percentage: 85 },
      { name: "Routing", percentage: 80 },
      { name: "Switching", percentage: 80 },
      { name: "Subnetting", percentage: 75 },
      { name: "Server Administration", percentage: 75 },
      { name: "Cisco Packet Tracer", percentage: 90 },
    ],
  },
  {
    id: "arduino",
    title: "Arduino & IoT",
    icon: "arduino",
    items: [
      { name: "Arduino", percentage: 90 },
      { name: "ESP8266", percentage: 80 },
      { name: "Ultrasonic Sensor", percentage: 95 },
      { name: "IR Sensor", percentage: 90 },
      { name: "Motor Driver", percentage: 80 },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    icon: "tools",
    items: [
      { name: "VS Code", percentage: 95 },
      { name: "Git", percentage: 80 },
      { name: "GitHub", percentage: 80 },
      { name: "Figma", percentage: 75 },
      { name: "Canva", percentage: 90 },
      { name: "Vercel", percentage: 75 },
    ],
  },
];
