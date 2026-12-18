import type { FacilityItem } from "@/types/institution";

export const facilitiesContent: FacilityItem[] = [
  {
    id: "science-lab",
    title: "Science Laboratory",
    description:
      "Sophisticated, ventilated science laboratories set up with equipment and safety measures under the supervision of experienced technicians and faculty.",
    iconName: "FlaskConical",
  },
  {
    id: "computer-lab",
    title: "Computer Laboratory",
    description:
      "Well-furnished computer laboratory equipped with 20 computers. Information Technology is a compulsory component of the curriculum to help students assess new technologies and use them productively.",
    iconName: "Monitor",
    highlight: "20 Computers",
  },
  {
    id: "library",
    title: "Library",
    description:
      "Dedicated school library supporting reading habits, reference study, and academic enrichment across classes.",
    iconName: "BookOpen",
  },
  {
    id: "sports",
    title: "Sports & Physical Education",
    description:
      "Physical and Health Education is a vital part of our curriculum. Alongside regular physical exercises and games, we organize sports events to develop team spirit and fitness.",
    iconName: "Trophy",
  },
  {
    id: "music",
    title: "Music & Cultural Arts",
    description:
      "Dedicated music and art instruction integrated into the school timetable to nurture creativity and cultural appreciation.",
    iconName: "Music",
  },
  {
    id: "transportation",
    title: "Transportation",
    description:
      "School transportation facilities supported by dedicated drivers and staff for safe student commute.",
    iconName: "Bus",
  },
  {
    id: "safety",
    title: "Safety & Security",
    description:
      "Committed to maintaining a safe, disciplined, and child-friendly campus environment.",
    iconName: "ShieldCheck",
  },
  {
    id: "extracurricular",
    title: "Extracurricular Activities",
    description:
      "Structured co-curricular and extracurricular programmes supporting holistic personality development.",
    iconName: "Sparkles",
  },
];

export const facilityNotes = {
  hostelAvailable: false,
  hostelNote: "Hostel facilities are not available at this institution.",
};
