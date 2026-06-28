export const STATS = [
  { num: "12,842", label: "Problems Submitted" },
  { num: "127", label: "Countries" },
  { num: "412", label: "Research Contributors" },
  { num: "8", label: "Evaluation Frameworks" },
  { num: "91", label: "Institutional Partners" },
];

export const LOGOS = [
  "UNICEF", "World Bank", "WHO", "UNESCO", "MIT",
  "Stanford", "Harvard", "Oxford", "UNDP", "Brookings",
  "RAND Corporation", "Rockefeller Foundation", "Gates Foundation", "IMF", "OECD",
];

export const FRAMEWORK_DIMENSIONS = [
  {
    icon: "◎",
    title: "Social Impact",
    desc: "Scale of human lives affected across age groups, geographies, and vulnerabilities.",
    score: 82,
  },
  {
    icon: "◈",
    title: "Economic Impact",
    desc: "Financial consequences at micro and macro scale — GDP, employment, cost of inaction.",
    score: 74,
  },
  {
    icon: "◉",
    title: "Environmental Impact",
    desc: "Climate, pollution, biodiversity, and natural resource implications.",
    score: 68,
  },
  {
    icon: "◇",
    title: "Technical Complexity",
    desc: "Difficulty of designing, testing, and deploying an effective solution.",
    score: 59,
  },
  {
    icon: "◑",
    title: "Urgency",
    desc: "Requires immediate attention — harm escalates materially without action now.",
    score: 78,
  },
  {
    icon: "△",
    title: "Scalability",
    desc: "Whether a solution can expand from pilot to global without proportional cost.",
    score: 63,
  },
  {
    icon: "◬",
    title: "Ethics & Rights",
    desc: "Privacy, fairness, informed consent, and human rights implications.",
    score: 88,
  },
  {
    icon: "◰",
    title: "Feasibility",
    desc: "Time, funding, infrastructure, and technology required today.",
    score: 55,
  },
  {
    icon: "◫",
    title: "Innovation Potential",
    desc: "Solving this problem could unlock adjacent scientific or social breakthroughs.",
    score: 71,
  },
  {
    icon: "◭",
    title: "Political Complexity",
    desc: "Degree of government involvement, regulatory barriers, and jurisdictional challenges.",
    score: 66,
  },
  {
    icon: "◳",
    title: "Long-term Sustainability",
    desc: "Duration and stability of positive impact once a solution is implemented.",
    score: 77,
  },
  {
    icon: "◲",
    title: "Global Relevance",
    desc: "Whether this is local, regional, or a worldwide systemic challenge.",
    score: 85,
  },
];

export const FEATURED_PROBLEMS = [
  {
    category: "Environment",
    score: 92,
    priority: "critical" as const,
    title: "Plastic Pollution in Marine Ecosystems",
    desc: "Accelerating degradation of ocean health from microplastic accumulation across 186 countries.",
    countries: 186,
    affected: "3.5 billion",
  },
  {
    category: "Healthcare",
    score: 94,
    priority: "critical" as const,
    title: "Mental Health Access Inequity",
    desc: "Over 1 billion people lack access to basic mental health infrastructure, disproportionately in low-income regions.",
    countries: 140,
    affected: "1 billion+",
  },
  {
    category: "Infrastructure",
    score: 91,
    priority: "critical" as const,
    title: "Water Scarcity and Access",
    desc: "Projected water stress affecting 3.5 billion people by 2035, driven by climate change and overextraction.",
    countries: 143,
    affected: "3.5 billion",
  },
  {
    category: "Agriculture",
    score: 87,
    priority: "high" as const,
    title: "Global Food Waste Crisis",
    desc: "One-third of all food produced globally is wasted while 800 million face food insecurity.",
    countries: 120,
    affected: "800 million",
  },
  {
    category: "Education",
    score: 88,
    priority: "high" as const,
    title: "The Global Education Gap",
    desc: "258 million children remain out of school. Digital divides are widening post-pandemic disparities.",
    countries: 92,
    affected: "258 million",
  },
  {
    category: "Technology",
    score: 83,
    priority: "elevated" as const,
    title: "Digital Privacy and Surveillance",
    desc: "Erosion of individual data rights as surveillance infrastructure scales without regulatory oversight.",
    countries: 67,
    affected: "4.8 billion",
  },
];

export const PROCESS_STEPS = [
  { num: 1, name: "Submission", desc: "Intake & validation" },
  { num: 2, name: "Natural Language Analysis", desc: "Intent & domain parsing" },
  { num: 3, name: "Domain Classification", desc: "Category & scope tagging" },
  { num: 4, name: "Evidence Extraction", desc: "References & data signals" },
  { num: 5, name: "Impact Estimation", desc: "13-dimension scoring" },
  { num: 6, name: "Risk Assessment", desc: "Harm vectors & uncertainty" },
  { num: 7, name: "Expert Review", desc: "Human validation layer" },
  { num: 8, name: "Report Published", desc: "Public + downloadable PDF" },
];

export const EXPERTS = [
  { initials: "KM", name: "Dr. Kavitha Menon", role: "Climate Scientist", institution: "MIT Media Lab" },
  { initials: "JH", name: "Prof. James Holloway", role: "Policy Economist", institution: "London School of Economics" },
  { initials: "AR", name: "Dr. Anika Reyes", role: "AI Ethics Researcher", institution: "Oxford Internet Institute" },
  { initials: "SO", name: "Dr. Samuel Okafor", role: "Urban Planning Expert", institution: "UN-Habitat" },
  { initials: "LP", name: "Dr. Lena Pavlova", role: "Public Health Expert", institution: "Johns Hopkins Bloomberg" },
  { initials: "TC", name: "Prof. Taini Chandra", role: "Environmental Law", institution: "Yale Law School" },
];

export const TIMELINE = [
  { year: "2024", title: "Organization Founded", desc: "Launched with a mandate to bring rigor to problem identification before solution building begins." },
  { year: "2025", title: "1,000 Problems Evaluated", desc: "Reached our first major milestone with evaluations spanning 60+ countries and 8 domains." },
  { year: "2026", title: "100 Countries Represented", desc: "Expanded our contributor network globally, with submissions from every inhabited continent." },
  { year: "2027", title: "Policy Partnerships", desc: "Formal agreements with 12 national governments to incorporate evaluation reports into policy cycles." },
  { year: "2028", title: "Global Research Network", desc: "Launch of the Open Problem Index — a public, searchable database of all evaluations." },
];

export const CATEGORIES = [
  "Healthcare", "Education", "Climate & Environment",
  "Agriculture & Food", "Technology & Digital Rights",
  "Transportation", "Infrastructure", "Finance & Economics",
  "Governance", "Human Rights", "Security", "Other",
];
