import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "digital-service",
    name: "Digital Service Portfolio",
    category: "Portfolio",
    technologies: ["HTML", "CSS", "JavaScript"],
    year: 2025,
    status: "completed",
    featured: true,
    description:
      "A digital service portfolio built to showcase freelance offerings with a clean, modern layout and fast-loading pages.",
    features: ["Responsive", "Fast Loading", "SEO Friendly", "Clean UI"],
    challenge:
      "Presenting multiple service categories clearly without overwhelming first-time visitors.",
    solution:
      "Organized content into focused sections with clear visual hierarchy and progressive disclosure.",
    liveUrl: "https://lackykz-digital-service.vercel.app/",
    image: "/screenshots/digital-service.png",
  },
  {
    id: "cafe",
    name: "Cafe Website",
    category: "Business Website",
    technologies: ["HTML", "CSS", "JavaScript"],
    year: 2025,
    status: "completed",
    featured: false,
    description:
      "A warm, inviting website for a cafe brand featuring a menu showcase, ambience gallery, and location details.",
    features: ["Responsive", "Smooth Animation", "Menu Showcase", "Gallery"],
    challenge:
      "Conveying the cafe's cozy atmosphere through a digital medium.",
    solution:
      "Used warm imagery, soft transitions, and a typography-led layout to translate the in-person feeling online.",
    liveUrl: "https://website-cafe-ten.vercel.app/",
    image: "/screenshots/cafe.png",
  },
  {
    id: "barbershop",
    name: "Barbershop Website",
    category: "Business Website",
    technologies: ["HTML", "CSS", "JavaScript"],
    year: 2025,
    status: "completed",
    featured: false,
    description:
      "A bold, masculine landing page for a barbershop brand with booking information and service pricing.",
    features: ["Responsive", "Booking Info", "Service Pricing", "Dark Theme"],
    challenge:
      "Building a strong, confident visual identity that stands out from generic templates.",
    solution:
      "Combined a high-contrast dark palette with sharp typography and confident spacing.",
    liveUrl: "https://website-barbershop-by-lacky.vercel.app/",
    image: "/screenshots/barbershop.png",
  },
  {
    id: "luxury-perfume",
    name: "Luxury Perfume Landing Page",
    category: "Product Showcase",
    technologies: ["HTML", "CSS", "JavaScript"],
    year: 2025,
    status: "completed",
    featured: true,
    description:
      "A premium landing page designed to showcase luxury fragrances using cinematic visuals, elegant animation, and a modern responsive layout.",
    features: ["Responsive", "Smooth Animation", "Cinematic Visuals", "Premium Feel"],
    challenge:
      "Creating smooth animations while maintaining excellent performance on low-end devices.",
    solution:
      "Optimized animations with GPU acceleration, lazy loading, and lightweight motion techniques.",
    liveUrl: "https://website-luxury-perfume-by-lacky.vercel.app/",
    image: "/screenshots/luxury-perfume.png",
  },
  {
    id: "gym",
    name: "Gym Website",
    category: "Business Website",
    technologies: ["HTML", "CSS", "JavaScript"],
    year: 2025,
    status: "completed",
    featured: false,
    description:
      "A high-energy website for a gym and fitness brand, built to convert visitors into sign-ups with clear calls to action.",
    features: ["Responsive", "Fast Loading", "Conversion Focused", "Interactive UI"],
    challenge:
      "Balancing an energetic visual style with clear, scannable information.",
    solution:
      "Used bold section breaks, strong contrast, and concise copy to guide visitors toward sign-up.",
    liveUrl: "https://website-gym-by-lacky.vercel.app/",
    image: "/screenshots/gym.png",
  },
  {
    id: "portfolio",
    name: "Personal Portfolio (V1)",
    category: "Portfolio",
    technologies: ["HTML", "CSS", "JavaScript"],
    year: 2025,
    status: "completed",
    featured: false,
    description:
      "The earlier iteration of Revaldi's personal portfolio — the foundation that led to REVALDI.OS.",
    features: ["Responsive", "SEO Friendly", "Clean UI"],
    challenge: "Establishing a consistent personal brand across the web.",
    solution:
      "Defined a reusable visual language later expanded into the REVALDI.OS design system.",
    liveUrl: "https://website-by-lacky.vercel.app/",
    image: "/screenshots/portfolio.png",
  },
];
