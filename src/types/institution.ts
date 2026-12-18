export interface NavItem {
  label: string;
  href: string;
  featureKey?: keyof FeatureFlags;
  children?: NavItem[];
}

export interface FeatureFlags {
  showAnnouncements: boolean;
  showNewsEvents: boolean;
  showGallery: boolean;
  showAdmissionsDetails: boolean;
  showStudentLogin: boolean;
  showParentLogin: boolean;
  showStaffLogin: boolean;
  showOnlinePayment: boolean;
  showOnlineAdmission: boolean;
}

export interface InstitutionConfig {
  identity: {
    name: string;
    shortName: string;
    tagline: string;
    taglineApproved: boolean;
    establishedYear: number;
    institutionType: string;
    management: string;
    classesOffered: string;
    location: string;
  };
  branding: {
    logoPath: string;
    logoAlt: string;
    faviconPath: string;
  };
  affiliation: {
    board: string;
    affiliationNumber: string;
    status: string;
  };
  contact: {
    officePhone: string;
    additionalPhone: string;
    landline: string;
    admissionEnquiry: string;
    email: string;
    whatsappPrimary: string;
    whatsappSecondary: string;
  };
  address: {
    line1: string;
    line2: string;
    city: string;
    district: string;
    state: string;
    pincode: string;
    country: string;
    fullAddress: string;
  };
  timings: {
    schoolWeekdays: string;
    schoolSaturday: string;
    officeHours: string;
    lunchBreak: string;
  };
  socialMedia: {
    facebook?: string;
    instagram?: string;
    youtube?: string;
    linkedin?: string;
    twitter?: string;
  };
  integrations: {
    googleMapsUrl: string;
    academicCalendarPdf: string;
    studentLoginUrl?: string;
    parentLoginUrl?: string;
    staffLoginUrl?: string;
    onlineFeePaymentUrl?: string;
    onlineAdmissionUrl?: string;
  };
  seo: {
    siteUrl: string;
    isStaging: boolean;
    defaultTitle: string;
    titleTemplate: string;
    defaultDescription: string;
    keywords: string[];
  };
  features: FeatureFlags;
}

export interface StaffMember {
  id: number;
  name: string;
  designation: string;
  category:
    | "Principal"
    | "Academic Coordinator"
    | "TGT"
    | "PRT"
    | "NTT"
    | "Physical Education"
    | "Music"
    | "Art"
    | "Library"
    | "Administrative Staff"
    | "Support Staff"
    | "Transportation Staff";
}

export interface BoardMember {
  slNo: number;
  name: string;
  designation: string;
  qualification?: string;
  occupation?: string;
  term?: string;
}

export interface AcademicProgramme {
  id: string;
  title: string;
  classes: string;
  description: string;
  subjects: string[];
}

export interface CoreValue {
  id: number;
  title: string;
  description: string;
  iconName: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  highlight?: string;
}

export interface NewsEventItem {
  slug: string;
  title: string;
  description: string;
  category: "News" | "Announcement" | "Event" | "Achievement" | "Award" | "Testimonial";
  date: string;
  image?: string;
  published: boolean;
  featured: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | "Campus"
    | "Classrooms"
    | "Faculty"
    | "Laboratories"
    | "Sports"
    | "Cultural Events"
    | "Annual Day"
    | "School Activities";
  image: string;
  caption: string;
  approved: boolean;
}
