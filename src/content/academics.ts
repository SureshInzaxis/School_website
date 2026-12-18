import type { AcademicProgramme } from "@/types/institution";

export const academicProgrammes: AcademicProgramme[] = [
  {
    id: "primary",
    title: "Primary School",
    classes: "Classes I to V",
    description:
      "Building strong foundational literacy, numeracy, environmental awareness, and creative expression in a joyful, child-friendly CBSE learning environment.",
    subjects: [
      "English (First Language)",
      "Kannada (Second Language)",
      "Hindi (Learning Basics Only)",
      "Mathematics",
      "Environmental Science",
      "Information Technology",
      "Physical Education",
      "General Knowledge (GK)",
      "Music",
      "Art & Craft",
    ],
  },
  {
    id: "middle",
    title: "Middle School",
    classes: "Classes VI to VIII",
    description:
      "Deepening analytical thinking, scientific inquiry, linguistic fluency, and collaborative problem-solving across core academic and co-scholastic disciplines.",
    subjects: [
      "English (First Language)",
      "Kannada (Second Language)",
      "Hindi (Third Language)",
      "Mathematics",
      "Science",
      "Social Studies",
      "Information Technology",
      "Physical Education",
      "Music",
      "Art & Craft",
    ],
  },
  {
    id: "secondary",
    title: "Secondary School",
    classes: "Classes IX to X",
    description:
      "Preparing students for CBSE board examinations with conceptual mastery, structured laboratory practice, and disciplined academic mentorship.",
    subjects: [
      "English (First Language)",
      "Kannada or Hindi (Second Language)",
      "Mathematics",
      "Science",
      "Social Studies",
      "Information Technology (Optional)",
      "Physical Education",
      "Music",
      "Art Education",
    ],
  },
];

export const teachingMethodologyContent = {
  title: "Teaching Methodology — English",
  introduction:
    "Our school follows a learner-centred, activity-based and communicative approach to teaching English. The main objective is to develop students' language proficiency, communication skills, creativity and confidence.",
  methods: [
    {
      name: "Communicative Language Teaching (CLT)",
      description: "Prioritizing real-life communication, fluency, and meaningful interaction.",
    },
    {
      name: "Activity-Based Learning",
      description: "Engaging students through structured classroom tasks, role-plays, and games.",
    },
    {
      name: "Learning by Doing",
      description: "Encouraging active participation rather than passive memorization.",
    },
    {
      name: "Grammar Translation Method (where appropriate)",
      description: "Supporting conceptual clarity in grammar and bilingual comprehension when needed.",
    },
    {
      name: "Direct Method",
      description: "Immersing students in English usage to build natural listening and speaking skills.",
    },
    {
      name: "Discussion and Demonstration Method",
      description: "Promoting critical thinking, articulation, and guided peer dialogue.",
    },
    {
      name: "Project-Based Learning",
      description: "Integrating research, writing, and presentation into purposeful student projects.",
    },
    {
      name: "Experiential Learning",
      description: "Connecting language concepts to real-world experiences and reflection.",
    },
    {
      name: "Collaborative and Group Learning",
      description: "Fostering teamwork, peer learning, and shared communication goals.",
    },
  ],
};

export const academicCalendarContent = {
  academicYear: "2026–2027",
  title: "Academic Calendar 2026–2027",
  description:
    "View or download the official academic almanac and calendar for the 2026–2027 academic session.",
  pdfUrl:
    "https://basavashree.org.in/wp-content/uploads/2026/12/almanac-calender-2026-27-Final-n.pdf",
};
