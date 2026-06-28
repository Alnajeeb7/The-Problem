import { PrismaClient, Priority, Category, Scope, ProblemStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ─── Stats ─────────────────────────────────────────────────────────────────
  const stats = [
    { key: 'problems_submitted', label: 'Problems Submitted', value: '12,842', order: 0 },
    { key: 'countries', label: 'Countries', value: '127', order: 1 },
    { key: 'research_contributors', label: 'Research Contributors', value: '412', order: 2 },
    { key: 'evaluation_frameworks', label: 'Evaluation Frameworks', value: '8', order: 3 },
    { key: 'institutional_partners', label: 'Institutional Partners', value: '91', order: 4 },
  ];

  for (const stat of stats) {
    await prisma.stat.upsert({
      where: { key: stat.key },
      update: stat,
      create: stat,
    });
  }
  console.log('✅ Stats seeded');

  // ─── Partners ──────────────────────────────────────────────────────────────
  const partners = [
    { name: 'UNICEF', type: 'ngo', order: 0 },
    { name: 'World Bank', type: 'government', order: 1 },
    { name: 'WHO', type: 'ngo', order: 2 },
    { name: 'UNESCO', type: 'ngo', order: 3 },
    { name: 'MIT', type: 'academic', order: 4 },
    { name: 'Stanford', type: 'academic', order: 5 },
    { name: 'Harvard', type: 'academic', order: 6 },
    { name: 'Oxford', type: 'academic', order: 7 },
    { name: 'UNDP', type: 'ngo', order: 8 },
    { name: 'Brookings', type: 'academic', order: 9 },
    { name: 'RAND Corporation', type: 'academic', order: 10 },
    { name: 'Rockefeller Foundation', type: 'ngo', order: 11 },
    { name: 'Gates Foundation', type: 'ngo', order: 12 },
    { name: 'IMF', type: 'government', order: 13 },
    { name: 'OECD', type: 'government', order: 14 },
  ];

  for (const p of partners) {
    await prisma.partner.create({ data: p }).catch(() => {});
  }
  console.log('✅ Partners seeded');

  // ─── Experts ───────────────────────────────────────────────────────────────
  const experts = [
    { initials: 'KM', name: 'Dr. Kavitha Menon', role: 'Climate Scientist', institution: 'MIT Media Lab', order: 0 },
    { initials: 'JH', name: 'Prof. James Holloway', role: 'Policy Economist', institution: 'London School of Economics', order: 1 },
    { initials: 'AR', name: 'Dr. Anika Reyes', role: 'AI Ethics Researcher', institution: 'Oxford Internet Institute', order: 2 },
    { initials: 'SO', name: 'Dr. Samuel Okafor', role: 'Urban Planning Expert', institution: 'UN-Habitat', order: 3 },
    { initials: 'LP', name: 'Dr. Lena Pavlova', role: 'Public Health Expert', institution: 'Johns Hopkins Bloomberg', order: 4 },
    { initials: 'TC', name: 'Prof. Taini Chandra', role: 'Environmental Law', institution: 'Yale Law School', order: 5 },
  ];

  for (const e of experts) {
    await prisma.expert.create({ data: e }).catch(() => {});
  }
  console.log('✅ Experts seeded');

  // ─── Featured problems ─────────────────────────────────────────────────────
  const problems = [
    {
      refId: 'TPI-2024-00001',
      title: 'Plastic Pollution in Marine Ecosystems',
      description: 'Accelerating degradation of ocean health from microplastic accumulation across 186 countries. Plastic pollution in marine environments represents one of the most pervasive and irreversible environmental challenges of the 21st century. Microplastics have been detected in the deepest ocean trenches and highest mountain ecosystems, entering food chains at every level.',
      category: Category.CLIMATE_ENVIRONMENT,
      scope: Scope.GLOBAL,
      affectedCount: '3.5 billion',
      severity: 9,
      stakeholders: ['Communities', 'Animals', 'Environment', 'Global Population'],
      consentGiven: true,
      status: ProblemStatus.PUBLISHED,
    },
    {
      refId: 'TPI-2024-00002',
      title: 'Mental Health Access Inequity',
      description: 'Over 1 billion people lack access to basic mental health infrastructure, disproportionately in low-income regions. The global mental health treatment gap remains above 75% in low-income countries. Stigma, workforce shortages, and systemic underfunding create compounding barriers that perpetuate cycles of untreated illness across generations.',
      category: Category.HEALTHCARE,
      scope: Scope.GLOBAL,
      affectedCount: '1 billion+',
      severity: 9,
      stakeholders: ['Adults', 'Children', 'Communities'],
      consentGiven: true,
      status: ProblemStatus.PUBLISHED,
    },
    {
      refId: 'TPI-2024-00003',
      title: 'Water Scarcity and Access',
      description: 'Projected water stress affecting 3.5 billion people by 2035, driven by climate change and overextraction of groundwater reserves. Aquifer depletion, glacial retreat, and increasing demand from agriculture and industry are converging to create acute water crises in regions that have historically been water-secure.',
      category: Category.INFRASTRUCTURE,
      scope: Scope.GLOBAL,
      affectedCount: '3.5 billion',
      severity: 9,
      stakeholders: ['Adults', 'Children', 'Communities', 'Environment'],
      consentGiven: true,
      status: ProblemStatus.PUBLISHED,
    },
    {
      refId: 'TPI-2024-00004',
      title: 'Global Food Waste Crisis',
      description: 'One-third of all food produced globally is wasted while 800 million face food insecurity. The paradox of abundance and scarcity is driven by inefficiencies across the supply chain — from post-harvest losses in developing nations to consumer-level waste in high-income countries.',
      category: Category.AGRICULTURE_FOOD,
      scope: Scope.GLOBAL,
      affectedCount: '800 million',
      severity: 8,
      stakeholders: ['Adults', 'Children', 'Communities', 'Businesses'],
      consentGiven: true,
      status: ProblemStatus.PUBLISHED,
    },
    {
      refId: 'TPI-2024-00005',
      title: 'The Global Education Gap',
      description: '258 million children remain out of school. Digital infrastructure gaps are widening post-pandemic disparities and creating a two-tiered global workforce.',
      category: Category.EDUCATION,
      scope: Scope.GLOBAL,
      affectedCount: '258 million',
      severity: 8,
      stakeholders: ['Children', 'Communities', 'Governments'],
      consentGiven: true,
      status: ProblemStatus.PUBLISHED,
    },
    {
      refId: 'TPI-2024-00006',
      title: 'Digital Privacy and Surveillance',
      description: 'Erosion of individual data rights as surveillance infrastructure scales without regulatory oversight. The commodification of personal data has outpaced legal frameworks in nearly every jurisdiction.',
      category: Category.TECHNOLOGY_DIGITAL_RIGHTS,
      scope: Scope.GLOBAL,
      affectedCount: '4.8 billion',
      severity: 7,
      stakeholders: ['Adults', 'Businesses', 'Governments'],
      consentGiven: true,
      status: ProblemStatus.PUBLISHED,
    },
  ];

  const evalData = [
    { socialImpact: 88, economicImpact: 76, environmentalImpact: 98, technicalComplexity: 72, urgency: 89, scalability: 70, ethicsRights: 85, feasibility: 58, innovationPotential: 74, politicalComplexity: 80, longTermSustainability: 82, globalRelevance: 98, priorityScore: 92, priority: Priority.CRITICAL, overallGrade: 'A+', executiveSummary: 'Plastic pollution in marine ecosystems represents a critical, largely irreversible threat to global biodiversity and human food systems. Immediate coordinated international action is required.' },
    { socialImpact: 98, economicImpact: 82, environmentalImpact: 40, technicalComplexity: 65, urgency: 96, scalability: 78, ethicsRights: 92, feasibility: 62, innovationPotential: 80, politicalComplexity: 60, longTermSustainability: 88, globalRelevance: 96, priorityScore: 94, priority: Priority.CRITICAL, overallGrade: 'A+', executiveSummary: 'The mental health access gap represents the largest unaddressed burden of disease globally. Digital health interventions and task-shifting models offer scalable pathways forward.' },
    { socialImpact: 95, economicImpact: 90, environmentalImpact: 85, technicalComplexity: 70, urgency: 92, scalability: 74, ethicsRights: 80, feasibility: 60, innovationPotential: 72, politicalComplexity: 85, longTermSustainability: 88, globalRelevance: 98, priorityScore: 91, priority: Priority.CRITICAL, overallGrade: 'A+', executiveSummary: 'Water scarcity is projected to become the defining geopolitical and humanitarian crisis of the next decade. Solutions require both technological innovation and international governance reform.' },
    { socialImpact: 90, economicImpact: 88, environmentalImpact: 82, technicalComplexity: 55, urgency: 80, scalability: 88, ethicsRights: 70, feasibility: 72, innovationPotential: 76, politicalComplexity: 65, longTermSustainability: 84, globalRelevance: 92, priorityScore: 87, priority: Priority.HIGH, overallGrade: 'A', executiveSummary: 'Food waste reduction offers among the highest impact-to-cost ratios of any intervention in the sustainable development space. Supply chain digitization and regulatory reform are primary levers.' },
    { socialImpact: 94, economicImpact: 86, environmentalImpact: 50, technicalComplexity: 60, urgency: 84, scalability: 82, ethicsRights: 88, feasibility: 68, innovationPotential: 82, politicalComplexity: 70, longTermSustainability: 90, globalRelevance: 90, priorityScore: 88, priority: Priority.HIGH, overallGrade: 'A', executiveSummary: 'Closing the education gap requires simultaneous investment in infrastructure, teacher training, and culturally responsive curriculum design at unprecedented scale.' },
    { socialImpact: 85, economicImpact: 80, environmentalImpact: 30, technicalComplexity: 68, urgency: 78, scalability: 86, ethicsRights: 96, feasibility: 70, innovationPotential: 78, politicalComplexity: 82, longTermSustainability: 76, globalRelevance: 88, priorityScore: 83, priority: Priority.ELEVATED, overallGrade: 'A', executiveSummary: 'Digital privacy erosion presents structural risks to democratic institutions and individual autonomy. Comprehensive data governance frameworks are urgently needed across jurisdictions.' },
  ];

  for (let i = 0; i < problems.length; i++) {
    const p = await prisma.problem.upsert({
      where: { refId: problems[i].refId },
      update: {},
      create: problems[i],
    });

    await prisma.evaluation.upsert({
      where: { problemId: p.id },
      update: {},
      create: {
        problemId: p.id,
        ...evalData[i],
        publishedAt: new Date(),
        reviewedBy: experts[i % experts.length].name,
        rootCauseAnalysis: 'Systemic underinvestment, policy fragmentation, and misaligned economic incentives are the primary root causes identified through our evidence synthesis process.',
        recommendedActions: '1. Establish international governance frameworks\n2. Fund pilot programs in highest-burden regions\n3. Commission comparative effectiveness research\n4. Engage private sector through impact incentives',
        estimatedBudget: '$2B - $15B annually (global coordinated effort)',
        estimatedTimeline: '5-15 years for measurable systemic change',
      },
    });
  }

  console.log('✅ Problems + evaluations seeded');
  console.log('🎉 Seed complete');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
