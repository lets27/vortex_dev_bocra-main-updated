export type AboutSection = {
  title: string;
  content: string | string[];
};

export type LeadershipMember = {
  name: string;
  role: string;
  image?: string;
  bio?: string | string[];
};

export type NavItem = {
  title: string;
  href?: string;
  children?: { title: string; href: string }[];
};

export type FAQItem = {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
  category: string;
  sourceUrl: string;
  relatedQuestions?: string[];
};

export type NewsEventItem = {
  title: string;
  summary: string;
  date: string;
  category: string;
  highlights: string[];
  href: string;
  ctaLabel: string;
  sourceUrl: string;
};

export type EquipmentApprovalSection = {
  title: string;
  description: string[];
  searchUrl: string;
  learnMoreUrl: string;
  sourceUrl: string;
};

export type QuickTask = {
  title: string;
  description: string;
  href: string;
  external?: boolean;
};

export type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type SearchItem = {
  title: string;
  description: string;
  href: string;
  category: string;
  keywords: string[];
  external?: boolean;
};

export type DocumentCategory = {
  title: string;
  description: string;
  groups: string[];
  href: string;
};

export type DocumentResource = {
  title: string;
  summary: string;
  group: string;
  href: string;
  sourceUrl: string;
};

export type LegislationDocument = {
  id: string;
  title: string;
  summary: string;
  href: string;
  sourceUrl: string;
  categoryId: string;
  categoryLabel: string;
  documentType: string;
  fileName: string;
  metadata: string[];
  keywords: string[];
};

export type LegislationCategory = {
  id: string;
  title: string;
  description: string;
  documents: LegislationDocument[];
};

export type ProjectSection = {
  id: string;
  title: string;
  summary: string;
  details: string[];
  highlights?: string[];
  relatedLinks?: { label: string; href: string; external?: boolean }[];
};



export type TenderItem = {
  id: string;
  title: string;
  summary: string;
  date: string;
  category: string;
  href: string;
  ctaLabel: string;
  sourceUrl: string;
  documents?: { label: string; href: string }[];
};

export const mainNav: NavItem[] = [
  { title: "Home", href: "/" },
  {
    title: "About Us",
    href: "/about",
    children: [
      { title: "Overview", href: "/about" },
      { title: "Key Milestones", href: "/about/key-milestones" },
      { title: "Board of Directors", href: "/about/board-of-directors" },
      { title: "Executive Management", href: "/about/executive-management" },
      { title: "Careers", href: "/about/careers" },
    ],
  },
  {
    title: "Regulated Sectors",
    href: "/regulated-sectors",
    children: [
      { title: "Dashboard", href: "/dashboard" },
    ],
  },
  {
    title: "Consumer",
    href: "/complaints",
    children: [
      { title: "Complaint Procedure", href: "/complaints" },
      { title: "Licence Registration Process", href: "/licensing" },
      { title: "Licensed Operators", href: "/licensing/licensed-operators" },
    ]
  },
  { title: "Documents", href: "/documents-legislation" },

  { title: "Media", href: "/media/news-events" },
  { title: "Tenders", href: "/tenders" },
  { title: "Contact", href: "/contact" },
];

export const mandateData = [
  {
    title: "Telecommunications",
    description: "Regulating fixed and mobile telecommunications networks and services.",
    icon: "Phone",
  },
  {
    title: "Internet",
    description: "Overseeing internet services, domains, and cybersecurity frameworks.",
    icon: "Globe",
  },
  {
    title: "Broadcasting",
    description: "Regulating commercial and community radio, and television broadcasting.",
    icon: "Radio",
  },
  {
    title: "Postal",
    description: "Supervising the provision of safe, reliable, and affordable postal services.",
    icon: "Mail",
  },
];

export const aboutOverview: AboutSection = {
  title: "Profile",
  content: [
    "Botswana Communications Regulatory Authority (BOCRA) was established through the Communications Regulatory Authority Act, 2012 (CRA Act) on the 1st of April 2013 to regulate the communications sector in Botswana, comprising telecommunications, Internet and Information and Communications Technologies (ICTs), radio communications, broadcasting, postal services and related matters.",
    "The CRA Act replaced the Broadcasting Act [Cap 72:04], the Telecommunications Act [Cap 72:03], and caused the amendment of the Postal Services Act to create a converged or an integrated regulatory authority for the communications industry."
  ]
};

export const coreValues = [
  { title: "Excellence", description: "We will strive to be the world-class leader in the provision of regulatory services through committed teams and impeccable customer service." },
  { title: "Proactiveness", description: "We will be forward looking in the delivery of our mandate, to keep up with evolving industry trends." },
  { title: "Integrity", description: "In the execution of our mandate we will demonstrate openness, honesty and accountability in all our decisions." },
  { title: "People", description: "We believe that our people are key to driving our success through their commitment and excellence. We shall therefore harness and develop individual skills and strengths to work as one." }
];

export const ceoMessage = {
  author: "Martin Mokgware",
  role: "Chief Executive",
  content: "I have the pleasure to present to you, our valued stakeholder, the new and improved BOCRA website. The improved website marks our continuous efforts to better reach out to you and at the same time receive your feedback so that we can serve you better. The website carries a new look with improved colour scheme and technical capabilities to improve navigation and enhance your user experience. The website can now be accessed through a variety of devices including hand held devices like mobile handsets without a compromise on its functionality. It is also designed to link better with our other online platforms particularly social media platforms. I invite you to explore and provide feedback on your user experience. Your insights are crucial in helping us improve this platform in a way that meets your expectations."
};

export const boardOfDirectors: LeadershipMember[] = [
  {
    name: "Dr. Bokamoso Basutli",
    role: "Board Member",
    bio: [
      "Dr. Bokamoso Basutli is a Professional Engineer and Senior Member of the Institute of Electrical and Electronics Engineers (IEEE). He is currently the Head of the Department of Electrical and Communications Systems Engineering at the Botswana International University of Science and Technology (BIUST), where he leads the delivery and coordination of Satellite Communications, Digital Signal Processing, and Artificial Intelligence (AI) modules.",
      "He serves as the leader of the Signal Processing, Networks, and Systems Research (SPNS) Group. He was the Principal Investigator (PI) and originator of the BotswanaSat-1 project, Botswana’s pioneering satellite initiative.",
      "Before joining academia, Dr. Basutli served as an Installation Engineer and later Lead Engineer with Singapore Technologies Electronics. He then worked as a Senior Telecommunications Engineer with the Civil Aviation Authority of Botswana (CAAB). He earned his Ph.D. in Electronics, Electrical, and Systems Engineering from Loughborough University, United Kingdom."
    ]
  },
  {
    name: "Moabi Pusumane",
    role: "Board Member",
    bio: [
      "Moabi Pusumane is a dynamic and results-driven executive with over 15 years of cross-functional experience in telecommunications, project management, market intelligence, route to market, and commercial leadership. Currently serving as Commercial Director at Coca-Cola Beverages Botswana, with responsibilities that include, driving sustainable revenue growth, portfolio innovation, and market expansion.",
      "His key achievements include the successful launch of the Schweppes Mixology campaign, which was later adopted across Africa; driving portfolio innovation during the COVID-19 pandemic with the successful introduction of the 1.5L pack; and leading Coca-Cola Beverages Botswana to win the 2023 Africa Customer Excellence Award."
    ]
  },
  {
    name: "Montle Phuthego",
    role: "Board Member",
    bio: [
      "Montle Phuthego is a seasoned business development, trade and investment expert who holds a Master of Science Degree in Economics from the University of Warwick in the United Kingdom. She has substantial experience in economic research, business development, trade and investment, coupled with a strong expertise and experience gained from several executive positions spanning over 20 years.",
      "She has previously served on a number of Boards - SPEDU, Letlole la Rona and Sechaba Brewery Holdings. Montle is currently the Country Director for TechnoServe, an international non-profit organisation delivering business solutions that build and strengthen businesses across various sectors."
    ]
  },
  {
    name: "Alta Dimpho Seleka",
    role: "Board Member",
    bio: [
      "Alta Dimpho Seleka is a distinguished finance professional with over two decades of senior leadership in public financial management and fiscal governance. She is a Fellow of both the Association of Chartered Certified Accountants (FCCA-UK) and the Botswana Institute of Chartered Accountants (FCPA-BICA).",
      "As Acting Commissioner for Finance and Administration at the Botswana Unified Revenue Service (BURS), Alta manages multibillion-pula tax revenues and corporate expenditure. Her mandate extends beyond financial reporting and audit oversight to include shared services, procurement, and the human resources functions of the Finance and Administration Division."
    ]
  },
  {
    name: "Lebogang George",
    role: "Board Member",
    bio: [
      "Lebogang George is a Partner at AJA/MCL, and an attorney admitted to the High Courts of Botswana. She has extensive experience in commercial law, procurement law, ICT law, IT governance, and data protection & privacy law in Botswana, South Africa, and the EU.",
      "She specialises in drafting and negotiating complex software agreements, commercial agreements and advising clients on compliance and governance matters. Her expertise covers the Botswana Data Protection Act, South Africa’s Protection of Personal Information Act, and the European General Data Protection Regulation."
    ]
  },
  {
    name: "Ronald Kgafela",
    role: "Board Member",
    bio: [
      "Ronald Kgafela is a seasoned Human Capital leader with over 20 years of experience spanning Human Resources, Organisational Development, Employment Relations, Change, and Transformation. He is a Certified Professional Business Coach (PBC), a Chartered Organisational Development Practitioner (CODP™️), and an Organisational Development Certified Consultant (ODCC) with GIODN.",
      "His career spans multiple industries, including utilities, manufacturing, mining, construction, retail, consulting, and banking. He held senior roles such as Head of Organisational Development, Country HR Manager, HR Business Partner, and Acting HR Director at FNBB, and currently serves as Head of HR at NBFIRA."
    ]
  },
  {
    name: "Dr. Kennedy Ramojela",
    role: "Board Member",
    bio: [
      "Dr Kennedy Ramojela holds a PhD in Media and Communications from Royal Melbourne Institute of Technology (RMIT) University, Melbourne, Australia. He did Master of Philosophy in film and broadcasting from the University of Southampton, UK.",
      "He is a Media and Communications practitioner and a senior executive with a keen focus on management, operations and strategy. Currently serving as a Media and Communications lecturer at the University of Botswana, Dr Ramojela oversees and lecturers in all digital media courses in the Department of Media Studies."
    ]
  }
];

export const executiveManagement: LeadershipMember[] = [
  {
    name: "Martin Mokgware",
    role: "Chief Executive",
    bio: ["Leading the Botswana Communications Regulatory Authority..."]
  }
];

export const careersData = {
  intro: "Botswana Communications Regulatory Authority (BOCRA) is the regulator of the Botswana communications sector, with responsibilities over telecommunications, broadcasting, postal and radio communication services. Technology is fast changing every aspect of our economy and telecommunications regulation is fast changing to keep pace with all these changes in the industry. This is an exciting time to be at the heart of this fast-moving sector. You can be part of it. Come and find out more about working for BOCRA and our current opportunities.",
  lifeAtBocra: "BOCRA is an organisation in which talented people work together, thrive and develop. We are committed to investing and supporting our Colleagues.",
  whatWeOffer: [
    "At BOCRA, people are our greatest asset, so developing our people is a fundamental part of our ethos. We take professional development very seriously.",
    "a comprehensive set of internal training courses;",
    "investment to attend appropriate external courses;",
    "sponsorships for professional or academic qualifications; and",
    "memberships of professional bodies."
  ],
  benefits: [
    "Pension allowance",
    "25 days holiday",
    "Private Medical Insurance",
    "Life Assurance",
    "Option to purchase additional annual leave",
    "Travel insurance"
  ]
};

export const bocraFaqItems: FAQItem[] = [
  {
    id: "bocra-when-was-it-established",
    question: "When was BOCRA established?",
    answer:
      "BOCRA says it was established through the Communications Regulatory Authority Act, 2012, and began operating on 1 April 2013 as Botswana's independent communications regulator.",
    keywords: ["bocra", "established", "cra act", "1 april 2013", "regulator"],
    category: "About BOCRA",
    sourceUrl: "https://www.bocra.org.bw/legislation",
    relatedQuestions: ["What sectors does BOCRA regulate?"],
  },
  {
    id: "bocra-what-sectors-does-it-regulate",
    question: "What sectors does BOCRA regulate?",
    answer:
      "BOCRA regulates Botswana's communications sector, including telecommunications, Internet and ICTs, radio communications, broadcasting, postal services, and related matters.",
    keywords: ["mandate", "telecommunications", "internet", "icts", "broadcasting", "postal"],
    category: "About BOCRA",
    sourceUrl: "https://www.bocra.org.bw/about-us",
    relatedQuestions: ["When was BOCRA established?"],
  },
  {
    id: "consumer-rights-what-rights-does-bocra-highlight",
    question: "What consumer rights does BOCRA highlight for telecommunications services?",
    answer:
      "BOCRA highlights the right to be informed, the right to choice, the right to be heard, and the right to safety. It says consumers should raise concerns with the service provider first and then with the Authority if those rights are not respected.",
    keywords: ["consumer rights", "informed", "choice", "heard", "safety"],
    category: "Consumer Rights",
    sourceUrl: "https://www.bocra.org.bw/consumer-education-and-advice",
    relatedQuestions: ["Should I contact my service provider before complaining to BOCRA?"],
  },
  {
    id: "complaints-contact-provider-first",
    question: "Should I contact my service provider before complaining to BOCRA?",
    answer:
      "Yes. BOCRA says consumers should first address the complaint with the relevant service provider, exhaust the operator's available remedy channels, and only escalate to BOCRA if the matter is not resolved satisfactorily.",
    keywords: ["complaint", "service provider", "escalate", "consumer", "operator"],
    category: "Complaints",
    sourceUrl: "https://www.bocra.org.bw/registering-complaints",
    relatedQuestions: [
      "What information do I need to submit when escalating a complaint to BOCRA?",
      "What kinds of complaints does BOCRA handle?",
    ],
  },
  {
    id: "complaints-what-information-to-submit",
    question: "What information do I need to submit when escalating a complaint to BOCRA?",
    answer:
      "BOCRA says the complaint referral should include the names and addresses of the parties involved, a brief statement of the facts, copies of relevant supporting documents, and the relief or remedy being sought.",
    keywords: ["complaint referral", "supporting documents", "relief sought", "facts", "parties involved"],
    category: "Complaints",
    sourceUrl: "https://www.bocra.org.bw/registering-complaints",
    relatedQuestions: ["Should I contact my service provider before complaining to BOCRA?"],
  },
  {
    id: "complaints-what-issues-does-bocra-handle",
    question: "What kinds of complaints does BOCRA handle?",
    answer:
      "BOCRA says it handles complaints including billing, failure to provide or repair telecommunications equipment and Internet service, interconnection problems, delays in repairing or connecting service, fault repairs, mobile phone problems, and Internet access contracts.",
    keywords: ["billing", "internet service", "interconnection", "fault repairs", "mobile phone", "contracts"],
    category: "Complaints",
    sourceUrl: "https://www.bocra.org.bw/complaints",
    relatedQuestions: ["How quickly does BOCRA attend to a complaint?"],
  },
  {
    id: "complaints-how-fast-does-bocra-respond",
    question: "How quickly does BOCRA attend to a complaint?",
    answer:
      "BOCRA says a complaint will be attended to within two days of receiving the letter, fax, or email. It also notes that more complex complaints may take longer, but the complainant will be kept informed of progress.",
    keywords: ["complaint timeline", "two days", "response time", "complex complaints"],
    category: "Complaints",
    sourceUrl: "https://www.bocra.org.bw/complaints",
    relatedQuestions: ["What kinds of complaints does BOCRA handle?"],
  },
  {
    id: "complaints-can-i-remain-anonymous",
    question: "Can I remain anonymous when lodging a complaint with BOCRA?",
    answer:
      "BOCRA says you will need to provide some personal information that may be shared with the service provider. It also warns that if you remain anonymous or withhold personal information, it may not be able to assist.",
    keywords: ["anonymous complaint", "personal information", "service provider", "privacy"],
    category: "Complaints",
    sourceUrl: "https://www.bocra.org.bw/complaints",
  },
  {
    id: "type-approval-what-is-it",
    question: "What is type approval and why does BOCRA require it?",
    answer:
      "BOCRA says type approval is required for communications equipment used to provide broadcasting or telecommunications services in Botswana. It is intended to ensure equipment complies with applicable standards, protects consumers from unsafe or substandard products, supports compatibility with local networks, and helps prevent harmful interference.",
    keywords: ["type approval", "equipment", "consumer protection", "standards", "interference"],
    category: "Type Approval",
    sourceUrl: "https://www.bocra.org.bw/type-approval",
    relatedQuestions: [
      "Which equipment needs type approval in Botswana?",
      "Is type approval the same as licensing?",
    ],
  },
  {
    id: "type-approval-which-equipment-needs-it",
    question: "Which equipment needs type approval in Botswana?",
    answer:
      "According to BOCRA's Type Approval FAQs, all telecommunications equipment that connects directly or seamlessly to a public telecommunications network, or intentionally transmits radio waves, is subject to type approval requirements.",
    keywords: ["equipment", "public telecommunications network", "radio waves", "rtte"],
    category: "Type Approval",
    sourceUrl: "https://www.bocra.org.bw/sites/default/files/documents/Type%20Approval%20FAQs.pdf",
    relatedQuestions: ["Who can apply for type approval?", "What is type approval and why does BOCRA require it?"],
  },
  {
    id: "type-approval-who-can-apply",
    question: "Who can apply for type approval?",
    answer:
      "BOCRA's Type Approval FAQs say local or international manufacturers, authorized importers, licensed operators, and resellers may apply to register radio and telecommunications terminal equipment.",
    keywords: ["manufacturer", "importer", "licensed operator", "reseller", "application"],
    category: "Type Approval",
    sourceUrl: "https://www.bocra.org.bw/sites/default/files/documents/Type%20Approval%20FAQs.pdf",
    relatedQuestions: ["Which equipment needs type approval in Botswana?"],
  },
  {
    id: "type-approval-certificate-validity",
    question: "How long is a type approval certificate valid?",
    answer:
      "BOCRA's Type Approval FAQs state that a type approval is valid for one year and can be renewed.",
    keywords: ["certificate validity", "one year", "renewable", "type approval"],
    category: "Type Approval",
    sourceUrl: "https://www.bocra.org.bw/sites/default/files/documents/Type%20Approval%20FAQs.pdf",
  },
  {
    id: "type-approval-cell-phone-jammers",
    question: "Are cell phone jammers legal in Botswana?",
    answer:
      "No. BOCRA's Type Approval FAQs state that cell phone jammers are not legal in Botswana.",
    keywords: ["cell phone jammer", "legal", "botswana", "radio equipment"],
    category: "Type Approval",
    sourceUrl: "https://www.bocra.org.bw/sites/default/files/documents/Type%20Approval%20FAQs.pdf",
    relatedQuestions: ["Is a GSM signal booster legal in Botswana?"],
  },
  {
    id: "type-approval-gsm-signal-booster",
    question: "Is a GSM signal booster legal in Botswana?",
    answer:
      "BOCRA's Type Approval FAQs say a GSM signal booster is allowed only for GSM operators to enhance their signal.",
    keywords: ["gsm signal booster", "legal", "operators", "signal enhancement"],
    category: "Type Approval",
    sourceUrl: "https://www.bocra.org.bw/sites/default/files/documents/Type%20Approval%20FAQs.pdf",
    relatedQuestions: ["Are cell phone jammers legal in Botswana?"],
  },
  {
    id: "type-approval-vs-licensing",
    question: "Is type approval the same as licensing?",
    answer:
      "No. BOCRA's Type Approval FAQs distinguish the two by explaining that type approval recognizes equipment for use on Botswana networks, while licensing relates to service provision.",
    keywords: ["type approval", "licensing", "service provision", "equipment certification"],
    category: "Type Approval",
    sourceUrl: "https://www.bocra.org.bw/sites/default/files/documents/Type%20Approval%20FAQs.pdf",
    relatedQuestions: ["What is type approval and why does BOCRA require it?"],
  },
  {
    id: "electronic-transactions-what-does-bocra-do",
    question: "What does BOCRA do under the Electronic Communications and Transactions Act?",
    answer:
      "BOCRA says it is responsible for accrediting secure electronic signature service providers, managing certificate authorities, developing technical standards, handling legal and policy issues, and appointing a pool of auditors for the accreditation process.",
    keywords: ["electronic communications and transactions", "secure electronic signature", "certificate authority", "auditors"],
    category: "Electronic Transactions",
    sourceUrl: "https://www.bocra.org.bw/electronic-communications-transactions",
    relatedQuestions: ["What does BOCRA do under the Electronic Records (Evidence) Act?"],
  },
  {
    id: "electronic-evidence-what-does-bocra-do",
    question: "What does BOCRA do under the Electronic Records (Evidence) Act?",
    answer:
      "BOCRA says its mandate includes establishing an approved process for producing electronic documents and certifying electronic records systems for integrity. The legislation page also explains that the Act deals with the admissibility of electronic evidence in court.",
    keywords: ["electronic records", "evidence", "certifying authority", "integrity", "electronic documents"],
    category: "Electronic Records",
    sourceUrl: "https://www.bocra.org.bw/legislation",
    relatedQuestions: ["What does BOCRA do under the Electronic Communications and Transactions Act?"],
  },
  {
    id: "privacy-what-rights-do-i-have",
    question: "What personal data rights does BOCRA say I have under its privacy notice?",
    answer:
      "BOCRA says that under the Botswana Data Protection Act, 2024, you have rights that include being informed about how your personal data is processed, accessing a copy of your data, requesting correction or deletion of inaccurate data, restricting processing in specific circumstances, withdrawing consent, and lodging complaints with the Information and Data Protection Commissioner.",
    keywords: ["privacy", "personal data", "bdpa", "data rights", "consent"],
    category: "Privacy",
    sourceUrl: "https://www.bocra.org.bw/about-us",
  },
  {
    id: "privacy-does-bocra-sell-personal-data",
    question: "Does BOCRA say it sells personal data to third parties?",
    answer:
      "No. In its privacy notice, BOCRA states that it does not sell personal information to third parties.",
    keywords: ["privacy notice", "third parties", "sell data", "personal information"],
    category: "Privacy",
    sourceUrl: "https://www.bocra.org.bw/about-us",
    relatedQuestions: ["What personal data rights does BOCRA say I have under its privacy notice?"],
  },
];

export const quickTaskLinks: QuickTask[] = [
  {
    title: "Find Documents",
    description: "Browse legislation, reports, guidelines, and consultations.",
    href: "/documents-legislation",
  },
  {
    title: "View Tenders",
    description: "Browse BOCRA tender notices, adjudication decisions, and procurement updates.",
    href: "/tenders",
  },
  {
    title: "File a Complaint",
    description: "Go to BOCRA's complaint process and submission route.",
    href: "/complaints",
  },
  {
    title: "Search Equipment",
    description: "Open BOCRA's equipment approval database.",
    href: "/consumer-portal",
    external: false,
  },
];

export const footerQuickLinks: FooterLink[] = [
  { label: "About BOCRA", href: "/about" },
  { label: "Documents & Legislation", href: "/documents-legislation" },
  { label: "Tenders", href: "/tenders" },
  { label: "News & Events", href: "/media/news-events" },
];

export const footerResourceLinks: FooterLink[] = [
  { label: "Consumer Complaints", href: "/complaints" },
  { label: "Registering Complaints", href: "https://www.bocra.org.bw/registering-complaints", external: true },
  { label: "Type Approval", href: "https://www.bocra.org.bw/type-approval", external: true },
  { label: "Privacy Notice", href: "https://www.bocra.org.bw/about-us", external: true },
];

export const featuredDocumentResources: DocumentResource[] = [
  {
    title: "Digital Services Act, 2025",
    summary: "One of the latest legislative documents surfaced on BOCRA's documents page.",
    group: "Acts",
    href: "/documents-legislation",
    sourceUrl: "https://www.bocra.org.bw/documents%26legislation",
  },
  {
    title: "Cybersecurity Act, 2025",
    summary: "Recent legislation listed in the latest documents index on BOCRA's portal.",
    group: "Acts",
    href: "/documents-legislation",
    sourceUrl: "https://www.bocra.org.bw/documents%26legislation",
  },
  {
    title: "State of ICTs in Botswana",
    summary: "A key industry reference document highlighted in the BOCRA documents listing.",
    group: "Industry Reports",
    href: "/documents-legislation",
    sourceUrl: "https://www.bocra.org.bw/documents%26legislation",
  },
  {
    title: "Information Communication Technologies Quality of Service and Quality of Experience Guidelines",
    summary: "Current guidance document featured in the BOCRA documents catalogue.",
    group: "Guidelines",
    href: "https://www.bocra.org.bw/documents%26legislation",
    sourceUrl: "https://www.bocra.org.bw/documents%26legislation",
  },
  {
    title: "BOCRA Type Approval Guidelines 2023",
    summary: "Guidelines directly relevant to equipment approval and market compliance.",
    group: "Guidelines For Type Approval",
    href: "https://www.bocra.org.bw/documents%26legislation",
    sourceUrl: "https://www.bocra.org.bw/documents%26legislation",
  },
  {
    title: "Consumer Protection Policy - Communication Sector",
    summary: "Policy resource that supports user rights, service standards, and complaints awareness.",
    group: "Policies",
    href: "https://www.bocra.org.bw/sites/default/files/documents/Consumer_Protection_Policy_-_Communications_Sector.pdf",
    sourceUrl: "https://www.bocra.org.bw/documents%26legislation",
  },
];

export const documentCategories: DocumentCategory[] = [
  {
    title: "Acts & Legislation",
    description: "Primary legal instruments and draft legislation that define BOCRA's regulatory mandate and current legal framework.",
    groups: ["Acts", "Draft Documents And Legislation", "Directives"],
    href: "https://www.bocra.org.bw/documents%26legislation",
  },
  {
    title: "Guidelines & Standards",
    description: "Operational guidance for quality of service, type approval, security, compliance, and sector expectations.",
    groups: ["Guidelines", "Guidelines For Type Approval", "Standards", "Procedures"],
    href: "https://www.bocra.org.bw/documents%26legislation",
  },
  {
    title: "Reports & Research",
    description: "Annual reports, studies, industry reports, and research publications for sector monitoring and public reference.",
    groups: ["Annual Reports", "Industry Reports", "Research Publications", "Studies"],
    href: "https://www.bocra.org.bw/documents%26legislation",
  },
  {
    title: "Consultations & Policy Development",
    description: "Consultation papers, discussion documents, policy resources, and stakeholder-facing publications.",
    groups: ["Consultations", "Discussion Papers", "Policies", "General Publications"],
    href: "https://www.bocra.org.bw/documents%26legislation",
  },
  {
    title: "Applications & Licensing",
    description: "Forms, licensing-related materials, and practical submission resources for regulated activities.",
    groups: ["Application Forms", "Licensing", "Projects"],
    href: "https://www.bocra.org.bw/documents%26legislation",
  },
];

export const documentsPageSections = [
  { id: "overview", label: "Overview" },
  { id: "browse", label: "Browse Categories" },
  { id: "featured", label: "Featured Documents" },
  { id: "actions", label: "Related Actions" },
];

export const legislationCategoriesData: LegislationCategory[] = [
  {
    id: "acts",
    title: "Acts",
    description: "Primary legal instruments surfaced from BOCRA's documents portal and linked directly to their attached files.",
    documents: [
      {
        id: "digital-services-act-2025",
        title: "Digital Services Act, 2025",
        summary: "BOCRA lists this attachment under Acts on the documents portal.",
        href: "https://www.bocra.org.bw/sites/default/files/sites/default/files/documents/digital_services_ACT.pdf",
        sourceUrl: "https://www.bocra.org.bw/node/62800",
        categoryId: "acts",
        categoryLabel: "Acts",
        documentType: "Final Document",
        fileName: "digital_services_ACT.pdf",
        metadata: [
          "Category: Acts",
          "Type: Final Document",
          "File: digital_services_ACT.pdf",
        ],
        keywords: ["digital services act", "2025", "acts", "law"],
      },
      {
        id: "cybersecurity-act-2025",
        title: "Cybersecurity Act, 2025",
        summary: "BOCRA lists this attachment under Acts on the documents portal.",
        href: "https://www.bocra.org.bw/sites/default/files/sites/default/files/documents/Cybersecurity_ACT_-_5%20Nov_2025.pdf",
        sourceUrl: "https://www.bocra.org.bw/node/62799",
        categoryId: "acts",
        categoryLabel: "Acts",
        documentType: "Final Document",
        fileName: "Cybersecurity_ACT_-_5 Nov_2025.pdf",
        metadata: [
          "Category: Acts",
          "Type: Final Document",
          "File: Cybersecurity_ACT_-_5 Nov_2025.pdf",
        ],
        keywords: ["cybersecurity act", "2025", "acts", "law"],
      },
      {
        id: "electronic-records-act",
        title: "Electronic Records Act",
        summary: "BOCRA lists this attachment under Acts on the documents portal.",
        href: "https://www.bocra.org.bw/sites/default/files/documents/Electronic%20Records%20Act.pdf",
        sourceUrl: "https://www.bocra.org.bw/electronic-records-act",
        categoryId: "acts",
        categoryLabel: "Acts",
        documentType: "Final Document",
        fileName: "Electronic Records Act.pdf",
        metadata: [
          "Category: Acts",
          "Type: Final Document",
          "File: Electronic Records Act.pdf",
        ],
        keywords: ["electronic records act", "acts", "records"],
      },
      {
        id: "data-protection-act-2018",
        title: "Data Protection Act, 2018",
        summary: "BOCRA lists this attachment under Acts on the documents portal.",
        href: "https://www.bocra.org.bw/sites/default/files/documents/32%20Act%2010-08-2018-Data%20Protection.pdf",
        sourceUrl: "https://www.bocra.org.bw/data-protection-act-0",
        categoryId: "acts",
        categoryLabel: "Acts",
        documentType: "Final Document",
        fileName: "32 Act 10-08-2018-Data Protection.pdf",
        metadata: [
          "Category: Acts",
          "Type: Final Document",
          "File: 32 Act 10-08-2018-Data Protection.pdf",
        ],
        keywords: ["data protection act", "2018", "acts", "privacy"],
      },
      {
        id: "broadcasting-act",
        title: "Broadcasting Act",
        summary: "BOCRA lists this attachment under Acts on the documents portal.",
        href: "https://www.bocra.org.bw/sites/default/files/documents/BROADCASTING%20ACT.pdf",
        sourceUrl: "https://www.bocra.org.bw/broadcasting-act",
        categoryId: "acts",
        categoryLabel: "Acts",
        documentType: "Final Document",
        fileName: "BROADCASTING ACT.pdf",
        metadata: [
          "Category: Acts",
          "Type: Final Document",
          "File: BROADCASTING ACT.pdf",
        ],
        keywords: ["broadcasting act", "acts", "broadcasting"],
      },
    ],
  },
  {
    id: "annual-reports",
    title: "Annual Reports",
    description: "Selected BOCRA and USAF annual reports linked directly to the published report files.",
    documents: [
      {
        id: "bocra-annual-report-2025",
        title: "BOCRA 2025 Annual Report",
        summary: "BOCRA lists this file under Annual Reports on the documents portal.",
        href: "https://www.bocra.org.bw/sites/default/files/sites/default/files/documents/BOCRA2025_ANNUAL_REPORT_%28WEB%29_compressed.pdf",
        sourceUrl: "https://www.bocra.org.bw/node/62785",
        categoryId: "annual-reports",
        categoryLabel: "Annual Reports",
        documentType: "Final Document",
        fileName: "BOCRA2025_ANNUAL_REPORT_(WEB)_compressed.pdf",
        metadata: [
          "Category: Annual Reports",
          "Type: Final Document",
          "File: BOCRA2025_ANNUAL_REPORT_(WEB)_compressed.pdf",
        ],
        keywords: ["annual report", "2025", "bocra", "report"],
      },
      {
        id: "bocra-annual-report-2024",
        title: "BOCRA 2024 Annual Report",
        summary: "BOCRA lists this file under Annual Reports on the documents portal.",
        href: "https://www.bocra.org.bw/sites/default/files/documents/BOCRA%202024%20ANNUAL%20REPORT%20WEB%20VERSION.pdf",
        sourceUrl: "https://www.bocra.org.bw/bocra-2024-annual-report",
        categoryId: "annual-reports",
        categoryLabel: "Annual Reports",
        documentType: "Final Document",
        fileName: "BOCRA 2024 ANNUAL REPORT WEB VERSION.pdf",
        metadata: [
          "Category: Annual Reports",
          "Type: Final Document",
          "File: BOCRA 2024 ANNUAL REPORT WEB VERSION.pdf",
        ],
        keywords: ["annual report", "2024", "bocra", "report"],
      },
      {
        id: "bocra-annual-report-2023",
        title: "BOCRA Annual Report 2023",
        summary: "BOCRA lists this file under Annual Reports on the documents portal.",
        href: "https://www.bocra.org.bw/sites/default/files/documents/2023%20Bocra%20Annual%20Report%2008012024.pdf",
        sourceUrl: "https://www.bocra.org.bw/bocra-annual-report-2023",
        categoryId: "annual-reports",
        categoryLabel: "Annual Reports",
        documentType: "Final Document",
        fileName: "2023 Bocra Annual Report 08012024.pdf",
        metadata: [
          "Category: Annual Reports",
          "Type: Final Document",
          "File: 2023 Bocra Annual Report 08012024.pdf",
        ],
        keywords: ["annual report", "2023", "bocra", "report"],
      },
      {
        id: "bocra-annual-report-2022",
        title: "BOCRA Annual Report 2022",
        summary: "BOCRA lists this file under Annual Reports on the documents portal.",
        href: "https://www.bocra.org.bw/sites/default/files/documents/BOCRA_Annual_Report-2022.pdf",
        sourceUrl: "https://www.bocra.org.bw/bocra-annual-report-2022",
        categoryId: "annual-reports",
        categoryLabel: "Annual Reports",
        documentType: "Final Document",
        fileName: "BOCRA_Annual_Report-2022.pdf",
        metadata: [
          "Category: Annual Reports",
          "Type: Final Document",
          "File: BOCRA_Annual_Report-2022.pdf",
        ],
        keywords: ["annual report", "2022", "bocra", "report"],
      },
      {
        id: "uasf-annual-report-2024",
        title: "USAF Annual Report 2024",
        summary: "BOCRA lists this file under Annual Reports on the documents portal.",
        href: "https://www.bocra.org.bw/sites/default/files/sites/default/files/documents/UASF_ANNUAL_REPORT_-_FINAL_%28edited%29_%282%29.pdf",
        sourceUrl: "https://www.bocra.org.bw/node/62760",
        categoryId: "annual-reports",
        categoryLabel: "Annual Reports",
        documentType: "Final Document",
        fileName: "UASF_ANNUAL_REPORT_-_FINAL_(edited)_(2).pdf",
        metadata: [
          "Category: Annual Reports",
          "Type: Final Document",
          "File: UASF_ANNUAL_REPORT_-_FINAL_(edited)_(2).pdf",
        ],
        keywords: ["uasf annual report", "2024", "report", "annual"],
      },
    ],
  },
  {
    id: "guidelines",
    title: "Guidelines",
    description: "Curated BOCRA guidelines and standards documents opened directly from their attached files.",
    documents: [
      {
        id: "qos-qoe-guidelines-2025",
        title: "Information Communication Technologies Quality of Service and Quality of Experience Guidelines",
        summary: "BOCRA lists this file under Guidelines on the documents portal.",
        href: "https://www.bocra.org.bw/sites/default/files/sites/default/files/documents/2025_Revised_QoS_QoE_Guidelines.pdf",
        sourceUrl: "https://www.bocra.org.bw/node/62782",
        categoryId: "guidelines",
        categoryLabel: "Guidelines",
        documentType: "Final Document",
        fileName: "2025_Revised_QoS_QoE_Guidelines.pdf",
        metadata: [
          "Category: Guidelines",
          "Type: Final Document",
          "File: 2025_Revised_QoS_QoE_Guidelines.pdf",
        ],
        keywords: ["quality of service", "quality of experience", "guidelines", "2025", "ict"],
      },
      {
        id: "website-application-security-guidelines",
        title: "Website Application Security Guidelines",
        summary: "BOCRA lists this file under Guidelines on the documents portal.",
        href: "https://www.bocra.org.bw/sites/default/files/sites/default/files/documents/Website_Application_Security_Guidelines.pdf",
        sourceUrl: "https://www.bocra.org.bw/node/62787",
        categoryId: "guidelines",
        categoryLabel: "Guidelines",
        documentType: "Final Document",
        fileName: "Website_Application_Security_Guidelines.pdf",
        metadata: [
          "Category: Guidelines",
          "Type: Final Document",
          "File: Website_Application_Security_Guidelines.pdf",
        ],
        keywords: ["website application security", "guidelines", "security", "web"],
      },
      {
        id: "emf-exposure-guidelines-2024",
        title: "BOCRA Electromagnetic Fields Exposure Guidelines",
        summary: "BOCRA lists this file under Guidelines on the documents portal.",
        href: "https://www.bocra.org.bw/sites/default/files/sites/default/files/documents/BOCRA_Electromagnetic_Guidelines_2024_V5_Online.pdf",
        sourceUrl: "https://www.bocra.org.bw/bocra-electromagnetic-fields-exposure-guidelines",
        categoryId: "guidelines",
        categoryLabel: "Guidelines",
        documentType: "Final Document",
        fileName: "BOCRA_Electromagnetic_Guidelines_2024_V5_Online.pdf",
        metadata: [
          "Category: Guidelines",
          "Type: Final Document",
          "File: BOCRA_Electromagnetic_Guidelines_2024_V5_Online.pdf",
        ],
        keywords: ["electromagnetic fields exposure", "guidelines", "emf", "2024"],
      },
      {
        id: "quality-of-service-guidelines-2013",
        title: "Quality Of Service Guidelines",
        summary: "BOCRA lists this file under Guidelines on the documents portal.",
        href: "https://www.bocra.org.bw/sites/default/files/documents/QUALITY%20OF%20SERVICE%20GUIDELINES%202013.pdf",
        sourceUrl: "https://www.bocra.org.bw/quality-service-guidelines",
        categoryId: "guidelines",
        categoryLabel: "Guidelines",
        documentType: "Final Document",
        fileName: "QUALITY OF SERVICE GUIDELINES 2013.pdf",
        metadata: [
          "Category: Guidelines",
          "Type: Final Document",
          "File: QUALITY OF SERVICE GUIDELINES 2013.pdf",
        ],
        keywords: ["quality of service", "guidelines", "2013", "qos"],
      },
      {
        id: "tariff-guidelines-2011",
        title: "BTA Guidelines On Tariffs For Telecommunications Services",
        summary: "BOCRA lists this file under Guidelines on the documents portal.",
        href: "https://www.bocra.org.bw/sites/default/files/documents/Tariff_Guidelines_2011.pdf",
        sourceUrl: "https://www.bocra.org.bw/bta-guidelines-tariffs-telecommunications-services",
        categoryId: "guidelines",
        categoryLabel: "Guidelines",
        documentType: "Final Document",
        fileName: "Tariff_Guidelines_2011.pdf",
        metadata: [
          "Category: Guidelines",
          "Type: Final Document",
          "File: Tariff_Guidelines_2011.pdf",
        ],
        keywords: ["tariff guidelines", "2011", "guidelines", "telecommunications"],
      },
    ],
  },
  {
    id: "draft-documents",
    title: "Draft Documents",
    description: "Draft and discussion documents from BOCRA's draft documents and legislation listings, opened directly from attachments.",
    documents: [
      {
        id: "draft-bocra-regulations",
        title: "Draft BOCRA Regulations",
        summary: "BOCRA lists this file under Draft Documents and Legislation.",
        href: "https://www.bocra.org.bw/sites/default/files/documents/DRAFT%20BOCRA%20REGULATIONS%20-%20Final.pdf",
        sourceUrl: "https://www.bocra.org.bw/draft-bocra-regulations",
        categoryId: "draft-documents",
        categoryLabel: "Draft Documents",
        documentType: "Draft Document",
        fileName: "DRAFT BOCRA REGULATIONS - Final.pdf",
        metadata: [
          "Category: Draft Documents",
          "Type: Draft Document",
          "File: DRAFT BOCRA REGULATIONS - Final.pdf",
        ],
        keywords: ["draft bocra regulations", "draft", "regulations"],
      },
      {
        id: "uasf-draft-manual-operating-procedures",
        title: "Universal Access and Services Fund: Draft Manual of Operating Procedures",
        summary: "BOCRA lists this file under Draft Documents and Legislation.",
        href: "https://www.bocra.org.bw/sites/default/files/documents/UNIVERSAL%20%20ACCESS%20AND%20SERVICE%20FUND%20DRAFT%20MANUAL%20OF%20OPERATING%20PROCEDURES.pdf",
        sourceUrl: "https://www.bocra.org.bw/universal-access-and-services-fund-draft-manual-operating-procedures",
        categoryId: "draft-documents",
        categoryLabel: "Draft Documents",
        documentType: "Draft Document",
        fileName: "UNIVERSAL ACCESS AND SERVICE FUND DRAFT MANUAL OF OPERATING PROCEDURES.pdf",
        metadata: [
          "Category: Draft Documents",
          "Type: Draft Document",
          "File: UNIVERSAL ACCESS AND SERVICE FUND DRAFT MANUAL OF OPERATING PROCEDURES.pdf",
        ],
        keywords: ["uasf", "draft manual", "operating procedures", "draft"],
      },
      {
        id: "draft-dispute-resolution-procedures",
        title: "Draft Dispute Resolution Procedures",
        summary: "BOCRA lists this file under Draft Documents and Legislation.",
        href: "https://www.bocra.org.bw/sites/default/files/documents/Dispute%20Resolution%20Service%20Procedure.pdf",
        sourceUrl: "https://www.bocra.org.bw/draft-dispute-resolution-procedures",
        categoryId: "draft-documents",
        categoryLabel: "Draft Documents",
        documentType: "Draft Document",
        fileName: "Dispute Resolution Service Procedure.pdf",
        metadata: [
          "Category: Draft Documents",
          "Type: Draft Document",
          "File: Dispute Resolution Service Procedure.pdf",
        ],
        keywords: ["dispute resolution procedures", "draft", "procedures"],
      },
      {
        id: "draft-uas-strategy-botswana",
        title: "Draft Final - UAS Strategy For Botswana",
        summary: "BOCRA lists this file under Draft Documents and Legislation.",
        href: "https://www.bocra.org.bw/sites/default/files/documents/FIRST%20Draft%20UAS%20strategy%20for%20Botswana.pdf",
        sourceUrl: "https://www.bocra.org.bw/draft-final-uas-strategy-botswana",
        categoryId: "draft-documents",
        categoryLabel: "Draft Documents",
        documentType: "Draft Document",
        fileName: "FIRST Draft UAS strategy for Botswana.pdf",
        metadata: [
          "Category: Draft Documents",
          "Type: Draft Document",
          "File: FIRST Draft UAS strategy for Botswana.pdf",
        ],
        keywords: ["uas strategy", "botswana", "draft", "universal access"],
      },
      {
        id: "draft-electronic-records-evidence-regulations",
        title: "Electronic Records (Evidence) Regulations",
        summary: "BOCRA lists this file under Draft Documents and Legislation.",
        href: "https://www.bocra.org.bw/sites/default/files/documents/Draft%20Electronic%20Records%20%28Evidence%29%20Regulations%20-%208%20May%202015.pdf",
        sourceUrl: "https://www.bocra.org.bw/electronic-records-evidence-regulations",
        categoryId: "draft-documents",
        categoryLabel: "Draft Documents",
        documentType: "Draft Document",
        fileName: "Draft Electronic Records (Evidence) Regulations - 8 May 2015.pdf",
        metadata: [
          "Category: Draft Documents",
          "Type: Draft Document",
          "File: Draft Electronic Records (Evidence) Regulations - 8 May 2015.pdf",
        ],
        keywords: ["electronic records evidence regulations", "draft", "2015"],
      },
    ],
  },
  {
    id: "studies",
    title: "Studies",
    description: "Selected BOCRA study and consultation documents linked directly to the published attachment files.",
    documents: [
      {
        id: "ict-market-study-executive-summary",
        title: "Executive Summary Of Market Study Of The Telecommunications And ICT Sector In Botswana",
        summary: "BOCRA lists this file under Studies on the documents portal.",
        href: "https://www.bocra.org.bw/sites/default/files/documents/Executve_Summary_of_the_Telecommunications_and_ICT_sector_in_Botswana.pdf",
        sourceUrl: "https://www.bocra.org.bw/executive-summary-market-study-telecommunications-and-ict-sector-botswana",
        categoryId: "studies",
        categoryLabel: "Studies",
        documentType: "Study",
        fileName: "Executve_Summary_of_the_Telecommunications_and_ICT_sector_in_Botswana.pdf",
        metadata: [
          "Category: Studies",
          "Type: Study",
          "File: Executve_Summary_of_the_Telecommunications_and_ICT_sector_in_Botswana.pdf",
        ],
        keywords: ["market study", "executive summary", "ict", "telecommunications", "study"],
      },
      {
        id: "ict-market-study-presentation",
        title: "Market Study Of The Telecoms And ICT Sector In Botswana",
        summary: "BOCRA lists this file under Studies on the documents portal.",
        href: "https://www.bocra.org.bw/sites/default/files/documents/Presentation_by_Analysys%20Mason_on_the_Botswana_Telecommunications_and_ICT_Market_Study.pdf",
        sourceUrl: "https://www.bocra.org.bw/market-study-telecoms-and-ict-sector-botswana",
        categoryId: "studies",
        categoryLabel: "Studies",
        documentType: "Study",
        fileName: "Presentation_by_Analysys Mason_on_the_Botswana_Telecommunications_and_ICT_Market_Study.pdf",
        metadata: [
          "Category: Studies",
          "Type: Study",
          "File: Presentation_by_Analysys Mason_on_the_Botswana_Telecommunications_and_ICT_Market_Study.pdf",
        ],
        keywords: ["market study", "analysys mason", "ict", "telecommunications", "study"],
      },
      {
        id: "internet-connectivity-hospitality-study",
        title: "Study On Internet Connectivity In Hospitality Facilities In Botswana",
        summary: "BOCRA lists this file under Studies on the documents portal.",
        href: "https://www.bocra.org.bw/sites/default/files/documents/Study%20on%20Internet%20Connectivity%20in%20Hospitality%20Facilities%20in%20Botswana.pdf",
        sourceUrl: "https://www.bocra.org.bw/study-internet-connectivity-hospitality-facilities-botswana",
        categoryId: "studies",
        categoryLabel: "Studies",
        documentType: "Study",
        fileName: "Study on Internet Connectivity in Hospitality Facilities in Botswana.pdf",
        metadata: [
          "Category: Studies",
          "Type: Study",
          "File: Study on Internet Connectivity in Hospitality Facilities in Botswana.pdf",
        ],
        keywords: ["internet connectivity", "hospitality", "botswana", "study"],
      },
      {
        id: "hospitality-internet-connectivity-draft-guidelines",
        title: "Draft Guidelines on Minimum Requirements for Internet Connectivity in the Hospitality Industry",
        summary: "BOCRA lists this file under Studies on the documents portal.",
        href: "https://www.bocra.org.bw/sites/default/files/documents/Draft%20Guidelines%20on%20Minimum%20Requirements%20For%20Internet%20Connectivity%20in%20the%20Hospitality%20Industry_0.pdf",
        sourceUrl: "https://www.bocra.org.bw/draft-guidelines-minimum-requirements-internet-connectivity-hospitality-industry",
        categoryId: "studies",
        categoryLabel: "Studies",
        documentType: "Draft Document",
        fileName: "Draft Guidelines on Minimum Requirements For Internet Connectivity in the Hospitality Industry_0.pdf",
        metadata: [
          "Category: Studies",
          "Type: Draft Document",
          "File: Draft Guidelines on Minimum Requirements For Internet Connectivity in the Hospitality Industry_0.pdf",
        ],
        keywords: ["draft guidelines", "internet connectivity", "hospitality", "study"],
      },
      {
        id: "icnirp-emf-guidelines",
        title: "Guidelines For Limiting Exposure To Time-Varying Electric, Magnetic, And Electromagnetic Fields (Up To 300 Ghz)",
        summary: "BOCRA lists this file under Studies on the documents portal.",
        href: "https://www.bocra.org.bw/sites/default/files/documents/ICNIRP-Guidelines_of_exposure_to_EMF.pdf",
        sourceUrl: "https://www.bocra.org.bw/guidelines-limiting-exposure-time-varying-electric-magnetic-and-electromagnetic-fields-300-ghz",
        categoryId: "studies",
        categoryLabel: "Studies",
        documentType: "Study",
        fileName: "ICNIRP-Guidelines_of_exposure_to_EMF.pdf",
        metadata: [
          "Category: Studies",
          "Type: Study",
          "File: ICNIRP-Guidelines_of_exposure_to_EMF.pdf",
        ],
        keywords: ["icnirp", "electromagnetic fields", "study", "exposure"],
      },
    ],
  },
];

export const projectSectionsData: ProjectSection[] = [
  {
    id: "cctld",
    title: "Country Code Top Level Domain (.bw)",
    summary:
      "BOCRA says the Government of Botswana mandated the Authority to perform regulatory and administrative functions for the registration of the .bw domain name.",
    details: [
      "The original BOCRA projects page explains that ISPs were to perform retail functions by registering and selling .bw domain names.",
      "It also says a Technical Advisory Committee was appointed with stakeholders from BOCRA, ISPs, operators, and academia to guide the .bw registry's operations.",
      "BOCRA notes that the TAC helps identify internet community needs, support fair competition, recommend development strategies, and represent the country in regional and international ccTLD forums.",
    ],
    highlights: [
      "Retail role for ISPs",
      "Technical Advisory Committee oversight",
      "Policy and public awareness sub-committees",
    ],
    relatedLinks: [
     
    ],
  },
  {
    id: "infrastructure-sharing",
    title: "Infrastructure Sharing",
    summary:
      "BOCRA says infrastructure sharing responds to the visual and environmental impact of rapidly expanding telecommunications infrastructure across Botswana.",
    details: [
      "The Authority says it worked with the Department of Environmental Affairs and public telecommunications operators to establish guidelines for sharing passive communications infrastructure.",
      "According to the projects page, the guidelines aim to reduce unnecessary duplication of passive infrastructure and protect the environment.",
      "BOCRA also states that the framework supports fair competition, lower operator expenditure, and better consideration of public health, safety, and environmental impacts.",
    ],
    highlights: [
      "Reduce infrastructure duplication",
      "Support environmental protection",
      "Promote fair access and competition",
    ],
    relatedLinks: [
     
    ],
  },
  {
    id: "digital-switchover",
    title: "Digital Switchover Process",
    summary:
      "BOCRA says Botswana's digital switchover work followed the ITU Regional Radiocommunications Conference planning process for digital broadcasting in Region 1.",
    details: [
      "The projects page notes that the RRC 06 agreed countries in the African and European region should complete digital switchover by 2015.",
      "BOCRA says Botswana established a Reference Group on 7 February 2008 to kick start the digital switchover and migration process.",
      "The original page points users to Go Digital Botswana for more detailed public information on the process.",
    ],
    highlights: [
      "Regional ITU planning context",
      "National reference group established in 2008",
      "Public information routed through Go Digital Botswana",
    ],
    relatedLinks: []
      
  },
];

export const tenderPageSections = [
  { id: "overview", label: "Overview" },
  { id: "tender-list", label: "Tender Listings" },
  { id: "next-steps", label: "Related Actions" },
];

export const siteSearchItems: SearchItem[] = [
  {
    title: "Documents & Legislation",
    description: "Browse BOCRA acts, reports, guidelines, policies, and consultations.",
    href: "/documents-legislation",
    category: "Page",
    keywords: ["documents", "legislation", "reports", "guidelines", "policies"],
  },
  {
    title: "Tenders",
    description: "Browse BOCRA tender notices, adjudication decisions, and supporting project context.",
    href: "/tenders",
    category: "Page",
    keywords: ["tenders", "procurement", "adjudication", "projects", "project context", "bids"],
  },
  {
    title: "News & Events",
    description: "See BOCRA public notices, media releases, and stakeholder updates.",
    href: "/media/news-events",
    category: "Page",
    keywords: ["news", "events", "public notice", "press release", "media"],
  },
  {
    title: "About BOCRA",
    description: "Read BOCRA's profile, mandate, values, and leadership links.",
    href: "/about",
    category: "Page",
    keywords: ["about", "profile", "mandate", "leadership"],
  },
  {
    title: "File a Complaint",
    description: "Go to BOCRA's complaints information and escalation route.",
    href: "/complaints",
    category: "Task",
    keywords: ["complaint", "consumer", "service provider", "file complaint"],
  },
  {
    title: "Search Equipment Approval Database",
    description: "Open BOCRA's customer portal for equipment approval and licence verification tasks.",
    href: "/consumer-portal",
    category: "Task",
    keywords: ["equipment", "type approval", "customer portal", "licence verification"],
    external: false,
  },
  {
    title: "Consumer Protection Policy - Communication Sector",
    description: "Open the policy document highlighted in BOCRA's documents hub.",
    href: "https://www.bocra.org.bw/sites/default/files/documents/Consumer_Protection_Policy_-_Communications_Sector.pdf",
    category: "Document",
    keywords: ["consumer protection", "policy", "communications sector"],
    external: true,
  },
  {
    title: "BOCRA Type Approval Guidelines 2023",
    description: "Open the type approval guidance listed in BOCRA's documents catalogue.",
    href: "https://www.bocra.org.bw/documents%26legislation",
    category: "Document",
    keywords: ["type approval", "guidelines", "equipment"],
    external: true,
  },
];

export const newsEventsData: NewsEventItem[] = [
  {
    title: "PUBLIC NOTICE - BOCRA WEBSITE DEVELOPMENT HACKATHON",
    summary:
      "BOCRA says the Authority's website is its primary digital platform for information access, regulatory publications, consumer protection tools, and stakeholder engagement, and that the current platform no longer fully supports those needs.",
    date: "Fri, 13 Mar 2026 - 12:00",
    category: "Public Notice",
    highlights: [
      "BOCRA frames its website as the Authority's primary digital platform.",
      "The platform supports information access, regulatory publications, and consumer protection tools.",
      "The notice says the current website no longer fully supports stakeholder needs.",
    ],
    href: "https://www.bocra.org.bw/sites/default/files/BOCRA_for_Web_Dev.Hackathon_%28public_notice%29.pdf",
    ctaLabel: "View Notice",
    sourceUrl: "https://www.bocra.org.bw/news%26events",
  },
  {
    title:
      "Press Release - BOTSWANA COLLABORATES WITH FIVE SADC MEMBER STATES TO SUBSTANTIALLY REDUCE AND HARMONISE INTERNATIONAL ROAMING TARIFFS",
    summary:
      "BOCRA says Botswana and five other SADC Member States collaborated to reduce and harmonise mobile roaming tariffs under the One Network Area framework, building on Botswana and Namibia's August 2024 implementation.",
    date: "Tue, 10 Mar 2026 - 12:00",
    category: "Press Release",
    highlights: [
      "Botswana worked with five SADC Member States on roaming tariff changes.",
      "The collaboration focuses on reducing and harmonising international roaming tariffs.",
      "BOCRA links the announcement to the One Network Area framework and the August 2024 Botswana-Namibia rollout.",
    ],
    href: "https://www.bocra.org.bw/sites/default/files/BOCRA_ONA_Press_Release.pdf",
    ctaLabel: "Read Release",
    sourceUrl: "https://www.bocra.org.bw/news%26events",
  },
  {
    title:
      "PUBLIC NOTICE - EXPRESSION OF INTEREST (EOI) FOR INCLUSION IN THE BOTSWANA COMMUNICATIONS REGULATORY AUTHORITY'S SUPPLIER DATABASE",
    summary:
      "BOCRA says it is inviting expressions of interest for inclusion in its supplier database and restates that the Authority regulates telecommunications, Internet and ICTs, radio communications, broadcasting, postal services, and related matters.",
    date: "Tue, 3 Feb 2026 - 12:00",
    category: "Public Notice",
    highlights: [
      "The notice invites expressions of interest for BOCRA's supplier database.",
      "It is aimed at suppliers seeking inclusion in the Authority's procurement database.",
      "BOCRA restates its communications-sector regulatory mandate in the notice.",
    ],
    href: "https://www.bocra.org.bw/sites/default/files/Supplier_Database_EOI_Advert.docx",
    ctaLabel: "Open Notice",
    sourceUrl: "https://www.bocra.org.bw/news%26events",
  },
  {
    title:
      "MEDIA RELEASE - BOCRA Approves Reduced Data Prices for Botswana Telecommunications Corporation (BTC)",
    summary:
      "BOCRA says it approved reduced BTC data tariffs with immediate effect following the pricing and costing study concluded in May 2025.",
    date: "Tue, 3 Feb 2026 - 12:00",
    category: "Media Release",
    highlights: [
      "BOCRA approved reduced BTC data prices.",
      "The reduced tariffs take effect immediately.",
      "The approval follows the pricing and costing study concluded in May 2025.",
    ],
    href: "https://www.bocra.org.bw/sites/default/files/BOCRA_for_BTC_Data_Prices_%5Bmedia_releases%5D.pdf",
    ctaLabel: "Read Release",
    sourceUrl: "https://www.bocra.org.bw/news%26events",
  },
  {
    title: "PUBLIC NOTICE - ITA Commercial Broadcasting Radio Station Licence",
    summary:
      "BOCRA says an administrative error affected the tender closing time, so bids submitted between 1200 and 1700hrs on Friday 23 January 2026 would be opened publicly on Tuesday 27 January 2026 at 1000hrs.",
    date: "Mon, 26 Jan 2026 - 12:00",
    category: "Public Notice",
    highlights: [
      "The notice addresses an administrative error on the tender closing time.",
      "Bids submitted between 1200 and 1700hrs on 23 January 2026 were still accepted for opening.",
      "BOCRA scheduled the public opening for 27 January 2026 at 1000hrs.",
    ],
    href: "https://www.bocra.org.bw/sites/default/files/Public_Notice_-_Commercial_Radio_License_ITA.pdf",
    ctaLabel: "Open Notice",
    sourceUrl: "https://www.bocra.org.bw/news%26events",
  },
  {
    title: "Press Release - BOCRA APPROVES REDUCED DATA PRICES FOR ORANGE BOTSWANA",
    summary:
      "BOCRA says Orange Botswana reduced its retail data tariffs following implementation of the recommendations from the May 2025 pricing and costing study.",
    date: "Thu, 27 Nov 2025 - 12:00",
    category: "Press Release",
    highlights: [
      "The release announces reduced retail data tariffs for Orange Botswana.",
      "BOCRA ties the tariff change to implemented study recommendations.",
      "The recommendations came from the May 2025 pricing and costing study.",
    ],
    href: "https://www.bocra.org.bw/sites/default/files/Press_Release_-_Reduction_in_Data_Charges_for_Orange.pdf",
    ctaLabel: "Read Release",
    sourceUrl: "https://www.bocra.org.bw/news%26events",
  },
  {
    title: "PRESS RELEASE - Mobile Network Operators (MNOs) Reduce Tariffs",
    summary:
      "BOCRA says it conducted a pricing and costing study, in consultation with industry stakeholders, to determine the actual costs of delivering communications services in Botswana and support affordability.",
    date: "Mon, 22 Sep 2025 - 12:00",
    category: "Press Release",
    highlights: [
      "BOCRA conducted a pricing and costing study on communications services.",
      "The work was done in consultation with industry stakeholders.",
      "BOCRA says the study was intended to support service affordability.",
    ],
    href: "https://www.bocra.org.bw/sites/default/files/BOCRA_Public_Release_MNOs_Reduce_Tariffs.pdf",
    ctaLabel: "Read Release",
    sourceUrl: "https://www.bocra.org.bw/news%26events",
  },
  {
    title: "BOCRA Newsletter - July 2025 (Issue 001)",
    summary:
      "BOCRA published its July 2025 newsletter for reading and download from the News & Events page.",
    date: "Mon, 14 Jul 2025 - 12:00",
    category: "Newsletter",
    highlights: [
      "This is BOCRA's July 2025 newsletter, Issue 001.",
      "The newsletter is available for reading online.",
      "BOCRA also provides it for download from the official News & Events page.",
    ],
    href: "https://www.bocra.org.bw/sites/default/files/BOCRA_NEWSLETTER_-_JULY_2025.pdf",
    ctaLabel: "Open Newsletter",
    sourceUrl: "https://www.bocra.org.bw/news%26events",
  },
  {
    title: "PRESS RELEASE - BOCRA Directs Mobile Network Operators to revise Tariffs",
    summary:
      "BOCRA says it completed a comprehensive pricing and costing study covering wholesale and retail communications services, and used that work to direct tariff revisions.",
    date: "Tue, 24 Jun 2025 - 12:00",
    category: "Press Release",
    highlights: [
      "BOCRA completed a comprehensive pricing and costing study.",
      "The study covered both wholesale and retail communications services.",
      "The findings were used to direct tariff revisions for operators.",
    ],
    href: "https://www.bocra.org.bw/sites/default/files/BOCRA_-_MNOs_Tarrif_Revision_%28Press_Release%29.pdf",
    ctaLabel: "Read Release",
    sourceUrl: "https://www.bocra.org.bw/news%26events",
  },
];

export const tenderItemsData: TenderItem[] = [
  {
    id: "solar-pv-adjudication-2026",
    title:
      "NOTICE OF ADJUDICATION DECISION - Supply and Installation of Solar Photovoltaic Panel System at BOCRA Head Office and Phakalane Spectrum House",
    summary:
      "BOCRA's current tenders listing links this adjudication decision directly to the attached decision document and shows a closing date of 27 March 2026.",
    date: "Fri, 27 Mar 2026 - 23:59",
    category: "Adjudication Decision",
    href: "https://www.bocra.org.bw/sites/default/files/tenders/Notice_of_Adjudication_Decision%5B84%5D.docx_.pdf",
    ctaLabel: "Open Decision Document",
    sourceUrl: "https://www.bocra.org.bw/tenders",
    documents: [
      {
        label: "Notice of Adjudication Decision PDF",
        href: "https://www.bocra.org.bw/sites/default/files/tenders/Notice_of_Adjudication_Decision%5B84%5D.docx_.pdf",
      },
    ],
  },
  {
    id: "insurance-brokerage-2026",
    title:
      "PUBLIC TENDER NOTICE - PROVISION OF INSURANCE BROKERAGE SERVICES TO THE BOTSWANA COMMUNICATIONS REGULATORY AUTHORITY (BOCRA) GROUP",
    summary:
      "BOCRA lists this public tender notice on its tenders pages and provides the linked tender document together with the published closing date.",
    date: "Fri, 30 Jan 2026 - 10:00",
    category: "Public Tender Notice",
    href: "https://www.bocra.org.bw/sites/default/files/tenders/BOCRA_Tender_Notice_Insurance_for_BOCRA_Group.pdf",
    ctaLabel: "Open Tender Document",
    sourceUrl: "https://www.bocra.org.bw/index.php/node/62790",
    documents: [
      {
        label: "Insurance Brokerage Tender Notice PDF",
        href: "https://www.bocra.org.bw/sites/default/files/tenders/BOCRA_Tender_Notice_Insurance_for_BOCRA_Group.pdf",
      },
    ],
  },
  {
    id: "commercial-radio-licensing-2026",
    title: "PUBLIC NOTICE - INVITATION TO APPLY FOR LICENSING OF COMMERCIAL BROADCASTING RADIO STATIONS",
    summary:
      "BOCRA publishes this invitation with the main licensing notice, clarification documents, and the closing date on the official tender notice page.",
    date: "Fri, 23 Jan 2026 - 17:00",
    category: "Public Notice",
    href: "https://www.bocra.org.bw/sites/default/files/tenders/BOCRA.ITA_.002.2025.26_Licensing_of_Commercial_Radio_Stations.pdf",
    ctaLabel: "Open Main Document",
    sourceUrl: "https://www.bocra.org.bw/node/62776",
    documents: [
      {
        label: "Commercial Radio Stations ITA PDF",
        href: "https://www.bocra.org.bw/sites/default/files/tenders/BOCRA.ITA_.002.2025.26_Licensing_of_Commercial_Radio_Stations.pdf",
      },
      {
        label: "Clarification Document 1 PDF",
        href: "https://www.bocra.org.bw/sites/default/files/tenders/Clarrification_Document_Commercial_FM_Broadcasting.pdf",
      },
      {
        label: "Clarification Document 2 PDF",
        href: "https://www.bocra.org.bw/sites/default/files/tenders/Clarification_Document_Commercial_Broadcasting_Services.pdf",
      },
      {
        label: "Clarification Document 3 PDF",
        href: "https://www.bocra.org.bw/sites/default/files/tenders/Clarification_Document_3_BOCRA.ITA_.002.2025.26.pdf",
      },
    ],
  },
  {
    id: "av-systems-adjudication-2025",
    title:
      "NOTICE OF ADJUDICATION DECISION - Design, Supply, Installation, and Commissioning of Audio Visual (AV) Systems for BOCRA Auditorium and Training",
    summary:
      "BOCRA lists this adjudication decision as a tender advert page and publishes the related document and closing date on the official notice page.",
    date: "Mon, 6 Oct 2025 - 10:00",
    category: "Adjudication Decision",
    href: "https://www.bocra.org.bw/sites/default/files/tenders/Adjudication%20decision%20-%20EOI%20for%20AV_.pdf",
    ctaLabel: "Open Decision Document",
    sourceUrl: "https://www.bocra.org.bw/node/62767",
    documents: [
      {
        label: "AV Systems Adjudication Decision PDF",
        href: "https://www.bocra.org.bw/sites/default/files/tenders/Adjudication%20decision%20-%20EOI%20for%20AV_.pdf",
      },
    ],
  },
  {
    id: "fm-expansion-adjudication-2025",
    title:
      "NOTICE OF ADJUDICATION DECISION - Supply, Installation, and Maintenance of Integrated FM Transmitter Systems in Tswapong and Bobirwa Districts",
    summary:
      "BOCRA publishes this notice of adjudication decision on its tenders pages with the linked document and the closing date shown on the source page.",
    date: "Tue, 25 Nov 2025 - 00:00",
    category: "Adjudication Decision",
    href: "https://www.bocra.org.bw/sites/default/files/tenders/Notice_of_Adjudication_Decision_%28FM_Expansion_for_Tswapong_%26_Bobirwa%29.docx_.pdf",
    ctaLabel: "Open Decision Document",
    sourceUrl: "https://www.bocra.org.bw/node/62781",
    documents: [
      {
        label: "FM Expansion Adjudication Decision PDF",
        href: "https://www.bocra.org.bw/sites/default/files/tenders/Notice_of_Adjudication_Decision_%28FM_Expansion_for_Tswapong_%26_Bobirwa%29.docx_.pdf",
      },
    ],
  },
];

export const equipmentApprovalData: EquipmentApprovalSection = {
  title: "Equipment Approval Database",
  description: [
    "BOCRA says Section 84 of the CRA Act mandates the Authority to type approve communications equipment that may be connected, used, or operated to provide broadcasting or telecommunications services in Botswana.",
    "The landing page explains that the type approval procedure helps ensure radio communication and telecommunication equipment used in Botswana complies with applicable international standards and supports consumer protection.",
  ],
  searchUrl: "/consumer-portal",
  learnMoreUrl: "https://www.bocra.org.bw/type-approval",
  sourceUrl: "https://www.bocra.org.bw/",
};

export const milestonesData = [
  { year: "1996", event: "Telecommunications Act passed and Botswana Telecommunications Authority (BTA) established as an independent regulator." },
  { year: "1998", event: "Introduction of competition in the telecommunications sector through the licensing of mobile operators (Mascom and Vista/Orange)." },
  { year: "2006", event: "Government decision to privatise BTC and further liberalize the communications market." },
  { year: "2008", event: "Establishment of BoFiNet; BTA begins regulating a converged ICT environment." },
  {
    year: "2012",
    event: "Communications Regulatory Authority (CRA) Act enacted, paving the way for a single converged regulator.",
  },
  { year: "2013", event: "BOCRA officially established on 1 April, merging Telecommunications, Broadcasting, and Postal regulation." },
  {
    year: "2015",
    event: "Converged ICT licensing framework modernized with the introduction of Public Telecommunications Operator (PTO) licenses.",
  },
  {
    year: "2017",
    event: "Official opening of the Spectrum Monitoring Facility (Spectrum House) to enhance frequency management.",
  },
  {
    year: "2021",
    event: "Implementation of the .BW ccTLD Registry/Registrar model to promote local internet ecosystem growth.",
  },
];

export const complaintProcedure = {
  title: "Consumer Complaint Procedure",
  cycle: [
    {
      step: 1,
      title: "Complain to the Service Provider",
      description: "First contact your service provider using their internal channels. This is mandatory before BOCRA can intervene.",
      requirements: "Request a reference number and a resolution timeline."
    },
    {
      step: 2,
      title: "Maintain Records",
      description: "Keep records of all correspondence and reference numbers provided by the service provider.",
      requirements: "Letters, emails, and dates of calls."
    },
    {
      step: 3,
      title: "Escalate within Operator",
      description: "If unsatisfied with the first response, request escalation to the operator's manager or customer care lead.",
      requirements: "Exhausted all internal provider channels."
    },
    {
      step: 4,
      title: "Escalate to BOCRA",
      description: "If the provider fails to resolve the issue satisfactorily within their own timeline, you may now contact BOCRA.",
      requirements: "Evidence of the initial complaint and the provider's response (or lack thereof)."
    }
  ],
  howToFile: [
    { method: "Online Portal", detail: "Use the official BOCRA Consumer Portal at consumerportal.bocra.org.bw" },
    { method: "Email", detail: "Consumer@BOCRA.org.bw or info@BOCRA.org.bw" },
    { method: "Phone", detail: "Call Compliance Officers at +267 368 5553 or 368 5500" },
    { method: "In-Person", detail: "Visit BOCRA: Plot 50671, Independence Avenue, Gaborone" }
  ],
  infoNeeded: [
    "Full Name and Contact Addresses of all parties",
    "Detailed but concise statement of facts",
    "Supporting documents (Contracts, Bills, Correspondence)",
    "The specific relief or remedy you are seeking"
  ]
};

export const regulatedSectorsData = [
  {
    id: "telecommunications",
    title: "Telecommunications",
    overview: "Regulating fixed and mobile telecommunications networks and services to ensure competitive and affordable communication.",
    tariffs: "BOCRA monitors retail and wholesale prices. Recent approvals include reduced data prices for BTC and Orange Botswana following the 2025 Costing Study.",
    marketStats: "Over 3.4 million active mobile subscriptions in Botswana; high penetration rate exceeding 100%.",
  },
  {
    id: "broadcasting",
    title: "Broadcasting",
    overview: "Ensuring a diverse and innovative broadcasting landscape including commercial and community radio and TV.",
    tariffs: "Licence fees for commercial broadcasting are reviewed periodically to reflect market value and regulatory costs.",
    marketStats: "Recent licensing of 3 additional commercial radio stations to increase platform diversity.",
  },
  {
    id: "postal",
    title: "Postal",
    overview: "Supervising safe, reliable, and affordable postal services across the country.",
    tariffs: "Universal service obligations ensure affordable basic postal services in rural and urban areas.",
    marketStats: "Converging with e-commerce logistics to modernize traditional postal reach.",
  },
  {
    id: "internet",
    title: "Internet",
    overview: "Overseeing internet services, .BW domain registry, and cybersecurity frameworks.",
    tariffs: "Promoting competition among ISPs to drive down the cost of high-speed broadband.",
    marketStats: "Significant growth in fiber-to-the-home (FTTH) connections in major urban hubs.",
  },
];

export const licensingProcessData = {
  title: "Licensing Application Process",
  steps: [
    { title: "Consult Requirements", detail: "Review the specific licensing guidelines and mandatory documents for your sector." },
    { title: "Submit Application", detail: "Complete the official application form and submit with the required supporting evidence." },
    { title: "Evaluation", detail: "BOCRA evaluates applications against technical, financial, and legal criteria (usually 60-90 days)." },
    { title: "Decision", detail: "Successful applicants are notified and issued a license upon payment of the relevant fees." }
  ],
  categories: [
    { name: "Service Provider Licence", info: "For entities providing telecommunications or postal services." },
    { name: "Spectrum Licence", info: "Requirement for any service using radio frequencies." },
    { name: "System Licence", info: "For the operation of infrastructure and network systems." },
    { name: "Content Licence", info: "For broadcasting and content delivery services." }
  ]
};

export const licensedOperatorsData = [
  {
    name: "Botswana Telecommunications Corporation (BTC)",
    sector: "Telecommunications",
    licenceType: "Public Telecommunications Operator",
    status: "Active",
    contact: "contact@btc.bw",
  },
  {
    name: "Mascom Wireless",
    sector: "Telecommunications",
    licenceType: "Public Telecommunications Operator",
    status: "Active",
    contact: "info@mascom.bw",
  },
  {
    name: "Orange Botswana",
    sector: "Telecommunications",
    licenceType: "Public Telecommunications Operator",
    status: "Active",
    contact: "info@orange.co.bw",
  },
  {
    name: "BoFiNet",
    sector: "Telecommunications",
    licenceType: "Wholesale Provider",
    status: "Active",
    contact: "info@bofinet.co.bw",
  },
  {
    name: "Yarona FM",
    sector: "Broadcasting",
    licenceType: "Commercial Radio",
    status: "Active",
    contact: "info@yaronafm.co.bw",
  },
  {
    name: "Duma FM",
    sector: "Broadcasting",
    licenceType: "Commercial Radio",
    status: "Active",
    contact: "info@dumafm.co.bw",
  },
  {
    name: "Gabz FM",
    sector: "Broadcasting",
    licenceType: "Commercial Radio",
    status: "Active",
    contact: "info@gabzfm.co.bw",
  },
  {
    name: "eBotswana TV",
    sector: "Broadcasting",
    licenceType: "Commercial Television",
    status: "Active",
    contact: "info@ebotswana.co.bw",
  },
  {
    name: "Botswana Post",
    sector: "Postal",
    licenceType: "Public Postal Operator",
    status: "Active",
    contact: "enquiries@botspost.co.bw",
  },
  {
    name: "Sprint Couriers",
    sector: "Postal",
    licenceType: "Commercial Courier",
    status: "Active",
    contact: "info@sprintcouriers.co.bw",
  },
  {
    name: "Internet Solutions Botswana",
    sector: "Internet",
    licenceType: "Value Added Network Service",
    status: "Active",
    contact: "info@is.co.bw",
  },
  {
    name: "MicroTeck",
    sector: "Internet",
    licenceType: "Internet Service Provider",
    status: "Active",
    contact: "support@microteck.co.bw",
  }
];

export const dashboardStatsBySector: Record<string, {
  globalMetrics: { label: string; value: string; trend: string; isPositive: boolean }[];
  operatorInsights: {
    mostComplaints: { name: string; sector: string; volume: number; period: string; primaryIssue: string };
    fastestResolution: { name: string; sector: string; time: string; period?: string; metric?: string };
  };
}> = {
  "All": {
    globalMetrics: [
      { label: "Complaint Resolution Rate", value: "88.4%", trend: "+2.1%", isPositive: true },
      { label: "License Approval Rate", value: "94.2%", trend: "+1.5%", isPositive: true },
      { label: "Active Network Outages", value: "3", trend: "-1", isPositive: true },
      { label: "Pending Type Approvals", value: "142", trend: "+12", isPositive: false }
    ],
    operatorInsights: {
      mostComplaints: { name: "Mascom Wireless", sector: "Telecommunications", volume: 1240, period: "Last 30 Days", primaryIssue: "Network Coverage" },
      fastestResolution: { name: "Botswana Post", sector: "Postal", time: "24 Hours" }
    }
  },
  "Telecommunications": {
    globalMetrics: [
      { label: "Complaint Resolution Rate", value: "82.1%", trend: "+1.1%", isPositive: true },
      { label: "License Approval Rate", value: "98.0%", trend: "+0.5%", isPositive: true },
      { label: "Active Network Outages", value: "3", trend: "-1", isPositive: true },
      { label: "Pending Type Approvals", value: "89", trend: "-5", isPositive: true }
    ],
    operatorInsights: {
      mostComplaints: { name: "Mascom Wireless", sector: "Telecommunications", volume: 1240, period: "Last 30 Days", primaryIssue: "Network Coverage" },
      fastestResolution: { name: "BoFiNet", sector: "Telecommunications", time: "18 Hours" }
    }
  },
  "Broadcasting": {
    globalMetrics: [
      { label: "Complaint Resolution Rate", value: "95.5%", trend: "+4.2%", isPositive: true },
      { label: "License Approval Rate", value: "89.4%", trend: "-2.1%", isPositive: false },
      { label: "Active Network Outages", value: "0", trend: "0", isPositive: true },
      { label: "Pending Type Approvals", value: "12", trend: "+2", isPositive: false }
    ],
    operatorInsights: {
      mostComplaints: { name: "eBotswana TV", sector: "Broadcasting", volume: 184, period: "Last 30 Days", primaryIssue: "Signal Interruption" },
      fastestResolution: { name: "Duma FM", sector: "Broadcasting", time: "12 Hours" }
    }
  },
  "Postal": {
    globalMetrics: [
      { label: "Complaint Resolution Rate", value: "91.2%", trend: "+1.8%", isPositive: true },
      { label: "License Approval Rate", value: "100%", trend: "0%", isPositive: true },
      { label: "Active Network Outages", value: "0", trend: "0", isPositive: true },
      { label: "Pending Type Approvals", value: "0", trend: "0", isPositive: true }
    ],
    operatorInsights: {
      mostComplaints: { name: "Sprint Couriers", sector: "Postal", volume: 312, period: "Last 30 Days", primaryIssue: "Late Delivery" },
      fastestResolution: { name: "Botswana Post", sector: "Postal", time: "24 Hours" }
    }
  },
  "Internet": {
    globalMetrics: [
      { label: "Complaint Resolution Rate", value: "85.7%", trend: "-1.5%", isPositive: false },
      { label: "License Approval Rate", value: "92.1%", trend: "+3.4%", isPositive: true },
      { label: "Active Network Outages", value: "1", trend: "0", isPositive: true },
      { label: "Pending Type Approvals", value: "41", trend: "+15", isPositive: false }
    ],
    operatorInsights: {
      mostComplaints: { name: "Internet Solutions Botswana", sector: "Internet", volume: 450, period: "Last 30 Days", primaryIssue: "Speed Throttling" },
      fastestResolution: { name: "MicroTeck", sector: "Internet", time: "36 Hours" }
    }
  }
};

export const operatorRiskScores = [
  { name: "Orange Botswana", sector: "Telecommunications", score: 85, level: "Low Risk", compliance: "98%" },
  { name: "BTC", sector: "Telecommunications", score: 72, level: "Medium Risk", compliance: "91%" },
  { name: "BoFiNet", sector: "Telecommunications", score: 92, level: "Low Risk", compliance: "99%" },
  { name: "Mascom Wireless", sector: "Telecommunications", score: 45, level: "High Risk", compliance: "82%" },
  { name: "Duma FM", sector: "Broadcasting", score: 88, level: "Low Risk", compliance: "97%" },
  { name: "eBotswana TV", sector: "Broadcasting", score: 62, level: "Medium Risk", compliance: "85%" },
  { name: "Sprint Couriers", sector: "Postal", score: 65, level: "Medium Risk", compliance: "88%" },
  { name: "Botswana Post", sector: "Postal", score: 91, level: "Low Risk", compliance: "98%" },
  { name: "Internet Solutions Botswana", sector: "Internet", score: 58, level: "High Risk", compliance: "84%" },
  { name: "MicroTeck", sector: "Internet", score: 79, level: "Medium Risk", compliance: "92%" },
];
