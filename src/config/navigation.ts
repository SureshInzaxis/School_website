import type { NavItem } from "@/types/institution";

export const mainNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about/",
    children: [
      { label: "About School", href: "/about/" },
      { label: "School History", href: "/about/history/" },
      { label: "Our Trust & Samiti", href: "/about/trust/" },
      { label: "Vision, Mission & Aim", href: "/about/vision-mission/" },
      { label: "Core Values", href: "/about/core-values/" },
      { label: "Chairman's Message", href: "/about/chairman/" },
      { label: "Principal's Message", href: "/about/principal/" },
      { label: "Board of Directors", href: "/about/management/" },
    ],
  },
  {
    label: "Academics",
    href: "/academics/",
    children: [
      { label: "Curriculum", href: "/academics/" },
      { label: "Primary School (I–V)", href: "/academics/#primary" },
      { label: "Middle School (VI–VIII)", href: "/academics/#middle" },
      { label: "Secondary School (IX–X)", href: "/academics/#secondary" },
      { label: "Teaching Methodology", href: "/academics/methodology/" },
      { label: "Faculty & Staff", href: "/faculty/" },
      { label: "Academic Calendar", href: "/academics/calendar/" },
    ],
  },
  { label: "Admissions", href: "/admissions/" },
  { label: "Facilities", href: "/facilities/" },
  { label: "Gallery", href: "/gallery/", featureKey: "showGallery" },
  { label: "News & Events", href: "/events/", featureKey: "showNewsEvents" },
  { label: "Mandatory Disclosure", href: "/mandatory-disclosure/" },
  { label: "Contact Us", href: "/contact/" },
];
