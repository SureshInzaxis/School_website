import type { InstitutionConfig } from "@/types/institution";

export const institutionConfig: InstitutionConfig = {
  identity: {
    name: "Basaveshwara Primary (CBSE) School",
    shortName: "Basaveshwara CBSE School",
    tagline: "Inspiring Minds. Building Character.",
    taglineApproved: false,
    establishedYear: 2013,
    institutionType: "School",
    management: "SAVVP Samiti",
    classesOffered: "Classes I to X",
    location: "Naregal, Karnataka, India",
  },
  branding: {
    logoPath: "/images/branding/logo.jpeg",
    logoAlt: "Basaveshwara Primary (CBSE) School, Naregal Logo",
    faviconPath: "/favicon.ico",
  },
  affiliation: {
    board: "CBSE, New Delhi",
    affiliationNumber: "830645",
    status: "Affiliated to CBSE, New Delhi (Affiliation No. 830645)",
  },
  contact: {
    officePhone: "+91 6364554176",
    additionalPhone: "+91 9740007689",
    landline: "08381-268003",
    admissionEnquiry: "+91 8867777235",
    email: "sacnaregal@gmail.com",
    whatsappPrimary: "916364554176",
    whatsappSecondary: "919740007689",
  },
  address: {
    line1: "SAVVP Campus, Abbigeri Road",
    line2: "Naregal",
    city: "Naregal",
    district: "Gadag",
    state: "Karnataka",
    pincode: "582119",
    country: "India",
    fullAddress: "SAVVP Campus, Abbigeri Road, Naregal – 582119, Gadag District, Karnataka, India",
  },
  timings: {
    schoolWeekdays: "Monday to Friday: 9:30 AM – 5:00 PM",
    schoolSaturday: "Saturday: 7:30 AM – 12:30 PM",
    officeHours: "10:30 AM – 3:00 PM",
    lunchBreak: "1:00 PM – 1:30 PM",
  },
  socialMedia: {
    facebook: "https://www.facebook.com/61589527676777/",
    instagram: "https://www.instagram.com/cbsebasaveshwara/",
    youtube: "https://www.youtube.com/@basaveshwarcbseschoolnareg5843",
  },
  integrations: {
    googleMapsUrl: "https://maps.app.goo.gl/ApcZzRLbheQAauB36?g_st=aw",
    academicCalendarPdf:
      "https://basavashree.org.in/wp-content/uploads/2026/12/almanac-calender-2026-27-Final-n.pdf",
  },
  seo: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://basaveshwaracbsenaregal.edu.in",
    isStaging: process.env.NEXT_PUBLIC_IS_STAGING === "true",
    defaultTitle: "Basaveshwara Primary (CBSE) School, Naregal | CBSE Affiliation No. 830645",
    titleTemplate: "%s | Basaveshwara Primary (CBSE) School, Naregal",
    defaultDescription:
      "Basaveshwara Primary (CBSE) School, Naregal (Est. 2013, CBSE Affiliation No. 830645) under SAVVP Samiti offers quality CBSE education for Classes I to X in Gadag District, Karnataka.",
    keywords: [
      "Basaveshwara CBSE School Naregal",
      "CBSE School in Naregal",
      "Basaveshwara Primary School",
      "School Admissions in Naregal",
      "CBSE Education in Gadag District",
      "Primary and Secondary Education in Naregal",
      "SAVVP Samiti Naregal",
    ],
  },
  features: {
    showAnnouncements: false,
    showNewsEvents: false,
    showGallery: false,
    showAdmissionsDetails: false,
    showStudentLogin: false,
    showParentLogin: false,
    showStaffLogin: false,
    showOnlinePayment: false,
    showOnlineAdmission: false,
  },
};
