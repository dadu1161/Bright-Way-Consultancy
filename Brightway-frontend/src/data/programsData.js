/** Enriched program catalog for discovery, filtering, and comparison */

export const COUNTRY_OPTIONS = ["USA", "Canada", "UK", "Germany", "Australia", "France", "Japan", "Europe", "Global"];

export const TUITION_RANGES = [
  { id: "all", label: "Any tuition" },
  { id: "free", label: "Free / Fully funded", min: 0, max: 0 },
  { id: "under10", label: "Under $10k/yr", min: 0, max: 10000 },
  { id: "10-25", label: "$10k – $25k/yr", min: 10000, max: 25000 },
  { id: "25-50", label: "$25k – $50k/yr", min: 25000, max: 50000 },
  { id: "50plus", label: "$50k+/yr", min: 50000, max: Infinity },
];

export const DEGREE_LEVELS = ["All", "Bachelor's", "Master's", "PhD", "Diploma", "Short-Term"];

export const POPULAR_DESTINATIONS = [
  { country: "Germany", flag: "🇩🇪", count: 6, highlight: "Tuition-free public universities" },
  { country: "USA", flag: "🇺🇸", count: 8, highlight: "Top-ranked research universities" },
  { country: "Canada", flag: "🇨🇦", count: 7, highlight: "PGWP & immigration pathways" },
  { country: "UK", flag: "🇬🇧", count: 5, highlight: "1-year master's programs" },
  { country: "Australia", flag: "🇦🇺", count: 4, highlight: "High quality of life" },
];

export const PROGRAMS_DATA = [
  {
    id: "b-cs", name: "BSc Computer Science", university: "Arizona State University", country: "USA",
    countries: ["USA", "Canada"], level: "Bachelor's", duration: "4 Years",
    tuition: "$29,000/yr", tuitionMin: 29000, tuitionMax: 32000,
    scholarship: "Merit scholarships available", hasScholarship: true, fullyFunded: false,
    deadline: "2026-08-15", featured: true, recentlyAdded: false,
    cgpa: "3.0+", ielts: "6.5",
    desc: "Foundational study in computing, algorithms, databases, and software design.",
  },
  {
    id: "b-ba", name: "BBA Business Administration", university: "University of Toronto", country: "Canada",
    countries: ["Canada"], level: "Bachelor's", duration: "4 Years",
    tuition: "$18,500/yr", tuitionMin: 18000, tuitionMax: 22000,
    scholarship: "Entrance awards up to $10,000", hasScholarship: true, fullyFunded: false,
    deadline: "2026-01-31", featured: true, recentlyAdded: true,
    cgpa: "3.2+", ielts: "6.5",
    desc: "Core training in marketing, management, finance, and entrepreneurship.",
  },
  {
    id: "b-se", name: "BSc Software Engineering", university: "TU Munich", country: "Germany",
    countries: ["Germany"], level: "Bachelor's", duration: "3.5 Years",
    tuition: "€0/semester", tuitionMin: 0, tuitionMax: 500,
    scholarship: "Semester contribution only (~€150)", hasScholarship: true, fullyFunded: true,
    deadline: "2026-07-15", featured: true, recentlyAdded: false,
    cgpa: "3.0+", ielts: "6.5",
    desc: "Software lifecycle, architecture, and industry-standard engineering practices.",
  },
  {
    id: "b-is", name: "BSc Information Systems", university: "University of Melbourne", country: "Australia",
    countries: ["Australia"], level: "Bachelor's", duration: "3 Years",
    tuition: "AUD $38,000/yr", tuitionMin: 35000, tuitionMax: 40000,
    scholarship: "International merit scholarships", hasScholarship: true, fullyFunded: false,
    deadline: "2026-11-30", featured: false, recentlyAdded: true,
    cgpa: "2.8+", ielts: "6.5",
    desc: "Bridge business needs with enterprise IT and data systems.",
  },
  {
    id: "b-med", name: "MBBS Medicine", university: "King's College London", country: "UK",
    countries: ["UK"], level: "Bachelor's", duration: "5 Years",
    tuition: "£46,000/yr", tuitionMin: 44000, tuitionMax: 48000,
    scholarship: "Limited bursaries", hasScholarship: false, fullyFunded: false,
    deadline: "2026-10-15", featured: false, recentlyAdded: false,
    cgpa: "3.5+", ielts: "7.0",
    desc: "Comprehensive clinical training and medical qualification pathway.",
  },
  {
    id: "b-eng", name: "BEng Engineering", university: "RWTH Aachen", country: "Germany",
    countries: ["Germany"], level: "Bachelor's", duration: "3 Years",
    tuition: "€0/semester", tuitionMin: 0, tuitionMax: 500,
    scholarship: "Public university — no tuition", hasScholarship: true, fullyFunded: true,
    deadline: "2026-07-15", featured: false, recentlyAdded: false,
    cgpa: "3.0+", ielts: "6.5",
    desc: "Mechanical, electrical, civil, and chemical engineering tracks.",
  },
  {
    id: "m-ds", name: "MSc Data Science", university: "University of British Columbia", country: "Canada",
    countries: ["Canada", "USA"], level: "Master's", duration: "2 Years",
    tuition: "$22,000/yr", tuitionMin: 20000, tuitionMax: 25000,
    scholarship: "Graduate fellowships available", hasScholarship: true, fullyFunded: false,
    deadline: "2026-12-01", featured: true, recentlyAdded: true,
    cgpa: "3.2+", ielts: "7.0",
    desc: "Machine learning, big data, visualization, and analytics at scale.",
  },
  {
    id: "m-cs", name: "MS Computer Science", university: "Georgia Tech", country: "USA",
    countries: ["USA"], level: "Master's", duration: "2 Years",
    tuition: "$32,000/yr", tuitionMin: 30000, tuitionMax: 35000,
    scholarship: "TA/RA positions available", hasScholarship: true, fullyFunded: false,
    deadline: "2026-02-01", featured: true, recentlyAdded: false,
    cgpa: "3.3+", ielts: "7.0",
    desc: "Advanced cloud systems, parallel computing, and software architecture.",
  },
  {
    id: "m-cyb", name: "MSc Cybersecurity", university: "University of Manchester", country: "UK",
    countries: ["UK"], level: "Master's", duration: "1 Year",
    tuition: "£28,000/yr", tuitionMin: 26000, tuitionMax: 30000,
    scholarship: "Chevening eligible", hasScholarship: true, fullyFunded: false,
    deadline: "2026-06-30", featured: false, recentlyAdded: true,
    cgpa: "3.0+", ielts: "6.5",
    desc: "Cryptography, network defense, risk analysis, and security auditing.",
  },
  {
    id: "m-mba", name: "MBA", university: "INSEAD", country: "France",
    countries: ["France", "Singapore"], level: "Master's", duration: "1 Year",
    tuition: "€89,000 total", tuitionMin: 85000, tuitionMax: 95000,
    scholarship: "Need & merit scholarships", hasScholarship: true, fullyFunded: false,
    deadline: "2026-03-15", featured: true, recentlyAdded: false,
    cgpa: "3.0+", ielts: "7.0",
    desc: "Executive leadership, strategy, finance, and global business operations.",
  },
  {
    id: "m-ai", name: "MSc Artificial Intelligence", university: "TU Delft", country: "Europe",
    countries: ["Germany", "Europe"], level: "Master's", duration: "2 Years",
    tuition: "€2,300/yr (EU rate)", tuitionMin: 2000, tuitionMax: 18000,
    scholarship: "Holland Scholarship eligible", hasScholarship: true, fullyFunded: false,
    deadline: "2026-04-01", featured: false, recentlyAdded: true,
    cgpa: "3.2+", ielts: "7.0",
    desc: "Neural networks, NLP, computer vision, and intelligent systems.",
  },
  {
    id: "p-fun", name: "Funded PhD in Engineering", university: "MIT", country: "USA",
    countries: ["USA"], level: "PhD", duration: "4–5 Years",
    tuition: "Fully funded", tuitionMin: 0, tuitionMax: 0,
    scholarship: "Full tuition + $3,800/mo stipend", hasScholarship: true, fullyFunded: true,
    deadline: "2026-12-15", featured: true, recentlyAdded: true,
    cgpa: "3.7+", ielts: "7.0",
    desc: "Doctoral research with teaching assistantship and tuition waiver.",
  },
  {
    id: "p-res", name: "PhD Research Fellowship", university: "Max Planck Institute", country: "Germany",
    countries: ["Germany"], level: "PhD", duration: "3–4 Years",
    tuition: "Fully funded", tuitionMin: 0, tuitionMax: 0,
    scholarship: "DAAD + institute funding", hasScholarship: true, fullyFunded: true,
    deadline: "2026-05-31", featured: true, recentlyAdded: false,
    cgpa: "3.5+", ielts: "7.0",
    desc: "Corporate lab collaboration and published research output.",
  },
  {
    id: "d-cert", name: "Professional Data Analytics Certificate", university: "Google / Coursera Partner", country: "Global",
    countries: ["Global"], level: "Diploma", duration: "6 Months",
    tuition: "$2,400 total", tuitionMin: 2000, tuitionMax: 3000,
    scholarship: "Financial aid available", hasScholarship: true, fullyFunded: false,
    deadline: "Rolling", featured: false, recentlyAdded: true,
    cgpa: "N/A", ielts: "N/A",
    desc: "Industry-recognized micro-credential for career advancement.",
  },
  {
    id: "d-rm", name: "Online MSc Management", university: "University of London", country: "Global",
    countries: ["Global"], level: "Diploma", duration: "2 Years",
    tuition: "£12,000 total", tuitionMin: 10000, tuitionMax: 14000,
    scholarship: "Partial fee waivers", hasScholarship: true, fullyFunded: false,
    deadline: "Rolling", featured: false, recentlyAdded: false,
    cgpa: "2.5+", ielts: "6.0",
    desc: "Flexible online master's for working professionals worldwide.",
  },
  {
    id: "s-ss", name: "Summer School — European Studies", university: "Sciences Po", country: "France",
    countries: ["France", "Europe"], level: "Short-Term", duration: "4 Weeks",
    tuition: "€3,500 total", tuitionMin: 3000, tuitionMax: 4000,
    scholarship: "Early-bird discounts", hasScholarship: true, fullyFunded: false,
    deadline: "2026-05-01", featured: false, recentlyAdded: true,
    cgpa: "2.5+", ielts: "6.0",
    desc: "Intensive summer program in policy, culture, and language.",
  },
  {
    id: "s-ep", name: "Exchange Semester Abroad", university: "Multiple partner universities", country: "USA",
    countries: ["USA", "Europe", "Japan"], level: "Short-Term", duration: "1 Semester",
    tuition: "Varies by partner", tuitionMin: 5000, tuitionMax: 20000,
    scholarship: "Erasmus+ grants (EU students)", hasScholarship: true, fullyFunded: false,
    deadline: "2026-03-30", featured: false, recentlyAdded: false,
    cgpa: "2.8+", ielts: "6.0",
    desc: "One-semester immersion with full credit transfer.",
  },
  {
    id: "s-lc", name: "Intensive Language Course", university: "Goethe-Institut", country: "Germany",
    countries: ["Germany"], level: "Short-Term", duration: "3–12 Months",
    tuition: "€800–€2,400", tuitionMin: 800, tuitionMax: 2400,
    scholarship: "Not typically available", hasScholarship: false, fullyFunded: false,
    deadline: "Rolling", featured: false, recentlyAdded: false,
    cgpa: "N/A", ielts: "N/A",
    desc: "German language immersion from A1 to C2 levels.",
  },
];

export function mapLevelToApply(level) {
  if (level === "Bachelor's") return "Undergraduate";
  if (level === "Master's") return "Postgraduate / Master's";
  if (level === "PhD") return "Doctorate / PhD";
  if (level === "Diploma") return "Diploma / Certificate";
  return "Language Course";
}

export function formatDeadline(deadline) {
  if (!deadline || deadline === "Rolling") return "Rolling admissions";
  try {
    return new Date(deadline).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  } catch {
    return deadline;
  }
}

export function isDeadlineUrgent(deadline) {
  if (!deadline || deadline === "Rolling") return false;
  const d = new Date(deadline);
  const days = (d - Date.now()) / (1000 * 60 * 60 * 24);
  return days >= 0 && days <= 60;
}
