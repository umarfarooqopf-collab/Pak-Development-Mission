// Default site content. Every fact here comes from PDM's existing website or
// its Annual Reports 2022 and 2023 (public/reports). Nothing is invented: if a
// section has no real content yet, it is left empty and hidden on the site.
// Admins can edit all of it from /admin; saved database values override these.

export type Stat = { value: string; label: string; source: string };
export type Story = { title: string; text: string; image: string; source: string };
export type Step = { title: string; text: string };
export type Faq = { question: string; answer: string };
export type Partner = { name: string; logo: string; description: string; group: string };

export const defaultContent = {
  about: {
    heading: "Who we are",
    text: "Pak Development Mission (PDM) is a national non-governmental, not-for-profit organization working for women, youth, children and marginalized segments of society. It was formally registered on 4 October 2012 by professionals and practitioners, many of whom had first worked as volunteers.\n\nPDM focuses on empowerment and self-reliance rather than charity alone: it builds people's engagement, capacity and partnerships, with a special focus on women and children. Social mobilization is its main way of working, with volunteers and youth mentors across Khyber Pakhtunkhwa, including the Newly Merged Districts.",
    image: "/slider/slider5.jpg",
  },
  mission: {
    vision: "We envisage development and empowerment with highest social values and better living standards for the marginalized community.",
    mission: "Our mission is to strive for the progress of the people; recognize the need, and design and implement effective programs to achieve the goal and objective of humanizing the marginalized community.",
    values: [
      "Right-based approach",
      "Empowerment",
      "Non-discrimination",
      "Transparency",
      "Collaboration & partnership",
      "Innovation",
      "Gender sensitivity",
    ],
  },
  impact: {
    intro: "Figures from PDM's published annual reports.",
    stats: [
      { value: "2012", label: "Formally registered on 4 October 2012", source: "Annual Report 2022" },
      { value: "55,000", label: "People reached by the National Financial Literacy Program over two years", source: "Annual Report 2022" },
      { value: "300", label: "Families given Ramzan ration packages in Khyber Pakhtunkhwa", source: "Annual Report 2023" },
      { value: "100", label: "Young women trained in leadership and entrepreneurship", source: "Annual Report 2022" },
    ] as Stat[],
  },
  stories: {
    intro: "Moments from PDM's work, as recorded in its annual reports.",
    items: [
      {
        title: "A first for Government Degree College Jamrud",
        text: "Under Empower to Lead in 2022, young women at Government Degree College Jamrud, District Khyber, took part in a full leadership and entrepreneurship training for the first time in the college's history.",
        image: "/images/projects/empower-to-lead-jamrud.jpg",
        source: "Annual Report 2022",
      },
      {
        title: "Ramzan with dignity",
        text: "In 2022, community donations let PDM give food packages to more than 55 households so they could observe Ramzan without worrying about their next meal. The packages were delivered discreetly, without taking photos, to protect each family's dignity.",
        image: "/images/projects/ramzan-packages.jpg",
        source: "Annual Report 2022",
      },
      {
        title: "Students as environmental ambassadors",
        text: "Fifteen students from Peshawar spoke with tourists and local hotels at Nathiagali about keeping tourist spots clean and safe. The report notes the trip greatly inspired young people from the Tribal Districts.",
        image: "/images/projects/cleanliness-drive-nathiagali-group.jpg",
        source: "Annual Report 2022",
      },
    ] as Story[],
  },
  donations: {
    intro: "PDM's annual reports describe how donated funds are handled, from choosing families to auditing the accounts.",
    steps: [
      { title: "Needs are verified", text: "Families in need, such as widows, orphans and people with disabilities, are listed and verified by community elders." },
      { title: "The board approves spending", text: "The Board of Directors agrees items, quantities, quality, vendors and maximum prices before anything is bought." },
      { title: "Help reaches the doorstep", text: "Support is delivered directly to each family's door, with care for their privacy and dignity." },
      { title: "Accounts are audited", text: "Internal and external audits check the accounts, and the results are shared in published annual reports." },
    ] as Step[],
    example: "In 2023, PKR 12,000 provided one Ramzan ration bag for a family of five.",
    exampleSource: "Annual Report 2023",
    bankName: "Summit bank/ Bank Al Makramah",
    accountTitle: "Pak Development Mission",
    iban: "PK29SUMB0902027140120234",
    swift: "SUMBPKKA",
    pledgeUrl: "https://forms.gle/1tYGNk7krMdQWRwcA",
  },
  faq: {
    items: [
      {
        question: "Is Pak Development Mission a registered organization?",
        answer: "Yes. PDM was formally registered on 4 October 2012. A five-member Board of Directors oversees the organization, and a seven-member Executive Committee led by the Chief Executive Officer manages its programmes.",
      },
      {
        question: "Where does PDM work?",
        answer: "PDM works with communities across Khyber Pakhtunkhwa, including the Newly Merged Districts. Its office is in Peshawar.",
      },
      {
        question: "How can I donate?",
        answer: "Transfer your donation to PDM's bank account (details are on the Donate page), then fill in the pledge form so the team can acknowledge your contribution.",
      },
      {
        question: "How are donations managed?",
        answer: "Spending is approved by the Board of Directors, families are verified with community elders, and the accounts go through internal and external audits. Annual reports are published on this website.",
      },
      {
        question: "How can I volunteer?",
        answer: "Fill in the form on the Volunteer page. The PDM team reviews every application.",
      },
    ] as Faq[],
  },
  partners: {
    intro: "PDM's memberships, alliances and partnerships with national and provincial networks and organizations.",
    items: [
      { name: "Member – EVAW Alliance KP", logo: "/partners/EVAW.jpeg", group: "Alliances & Memberships", description: "PDM is an active member of the Elimination of Violence Against Women (EVAW) Alliance Khyber Pakhtunkhwa, contributing to collective efforts to end gender-based violence and protect women's rights across the province." },
      { name: "National Humanitarian Network", logo: "/partners/NHN.png", group: "Alliances & Memberships", description: "PDM is a recognized member of the National Humanitarian Network (NHN), enabling coordinated disaster response, resource mobilization, and collaboration with leading humanitarian actors across Pakistan." },
      { name: "Child Rights Movement", logo: "/partners/child right logo.jpg", group: "Alliances & Memberships", description: "As a member of the Child Rights Movement, PDM actively advocates for the protection, promotion, and fulfillment of children's rights — including access to education, healthcare, and protection from exploitation." },
      { name: "Partner – All Pakistan Women Association", logo: "/partners/all paksitan women logo.jpg", group: "Alliances & Memberships", description: "PDM partners with the All Pakistan Women Association (APWA) to advance women's empowerment, social welfare, and gender equality initiatives at the national level." },
      { name: "Partner – Quick Action Foundation", logo: "/partners/quick action logo.png", group: "Alliances & Memberships", description: "In partnership with Quick Action Foundation, PDM works on rapid-response social development projects, combining resources and expertise to serve vulnerable communities more effectively." },
      { name: "Youth Directorate KP", logo: "/partners/youth.jpg", group: "Government Collaborations", description: "PDM collaborates with the Youth Directorate of Khyber Pakhtunkhwa to design and implement youth development programs, leadership training, and skill-building initiatives that prepare young people for an active role in society." },
      { name: "Tourism & Culture Department", logo: "/partners/tourism.jpg", group: "Government Collaborations", description: "Working alongside the Tourism and Culture Department, PDM supports initiatives that promote local heritage, cultural awareness, and sustainable tourism as tools for community economic development." },
      { name: "Sports Department KP", logo: "/partners/sportskp.jpg", group: "Government Collaborations", description: "PDM collaborates with the Sports Department of Khyber Pakhtunkhwa to promote sports as a vehicle for youth engagement, physical wellness, community cohesion, and talent development." },
    ] as Partner[],
  },
  contact: {
    email: "info@pdmission.org",
    phone: "+92 301 8567266",
    address: "Peshawar, Khyber Pakhtunkhwa, Pakistan",
  },
};

export type SiteContent = typeof defaultContent;
export type ContentKey = keyof SiteContent;

// ---- List content, inserted into the database once on first setup ----

export type ProjectSeed = {
  slug: string; title: string; program_area: string; location: string; period: string;
  partners: string; summary: string; body: string; outcome: string; image: string;
  gallery: string[]; source: string; featured: boolean; published: boolean;
};

export const seedProjects: ProjectSeed[] = [
  {
    slug: "empower-to-lead",
    title: "Empower to Lead",
    program_area: "Women & Youth Empowerment",
    location: "Peshawar and District Khyber",
    period: "2022",
    partners: "Supported by Australia Awards",
    summary: "Leadership and entrepreneurship training for 100 young women across three institutes in Peshawar and Khyber.",
    body: "In 2022 PDM ran specialized training sessions for 100 young women in Peshawar and District Khyber, with support from Australia Awards. The aim was to give young women essential leadership and entrepreneurship skills for their personal growth and their contribution to society.\n\nSessions took place at Abasyn University, Government Degree College Jamrud and Government Girls Commerce College Peshawar.",
    outcome: "100 young women trained. It was the first time young women at Government Degree College Jamrud took part in such a comprehensive training programme.",
    image: "/images/projects/empower-to-lead-jamrud.jpg",
    gallery: ["/images/projects/empower-to-lead-session.jpg", "/images/projects/empower-to-lead-workshop.jpg"],
    source: "Annual Report 2022",
    featured: true,
    published: true,
  },
  {
    slug: "national-financial-literacy-program",
    title: "National Financial Literacy Program",
    program_area: "Livelihood & Community Development",
    location: "Khyber Pakhtunkhwa",
    period: "Reported in 2022",
    partners: "With Zufash Consultants, under the State Bank of Pakistan's National Financial Literacy Program",
    summary: "Financial awareness sessions for youth and the wider community on money management and entrepreneurship.",
    body: "PDM worked with Zufash Consultants to run the National Financial Literacy Program for youth and the general community in Khyber Pakhtunkhwa. The programme was initiated by the State Bank of Pakistan and funded by the Asian Development Bank in 2019, and aims to improve financial awareness among students and the public, with a focus on financial management and entrepreneurship.",
    outcome: "About 55,000 people reached over two years.",
    image: "/images/projects/nflp-community-session.jpg",
    gallery: ["/images/projects/nflp-ceremony.jpg", "/images/projects/nflp-women-session.jpg", "/images/projects/nflp-outdoor-session.jpg"],
    source: "Annual Report 2022",
    featured: false,
    published: true,
  },
  {
    slug: "ramzan-ration-packages",
    title: "Ramzan Ration Packages",
    program_area: "Emergency Relief",
    location: "Peshawar and District Khyber",
    period: "2022 – 2023",
    partners: "Funded by community members and philanthropists",
    summary: "Food packages for widows, orphans, people with disabilities and other families in need before and during Ramzan.",
    body: "In 2022, donations from the community allowed PDM to give essential food packages to more than 55 households in Khyber Pakhtunkhwa. Each package was designed to sustain a family of five and was distributed discreetly, without photos.\n\nIn 2023 the Board of Directors planned the project two months ahead, agreeing items, quality, vendors and price limits. The team listed 75 families in need in Peshawar and Khyber, verified by community elders, and delivered the packages to their doorsteps starting 10 days before Ramzan. Each package cost PKR 12,000 and included flour, ghee, sugar, rice, pulses, tea and Rooh Afza.",
    outcome: "The 2023 annual report records Ramzan packages provided to 300 families in Khyber Pakhtunkhwa.",
    image: "/images/projects/ramzan-packages.jpg",
    gallery: ["/images/projects/ramzan-packages-delivery.jpg"],
    source: "Annual Reports 2022 and 2023",
    featured: false,
    published: true,
  },
  {
    slug: "cleanliness-drive-galiyat",
    title: "Cleanliness and Environmental Awareness Drive",
    program_area: "Women & Youth Empowerment",
    location: "Nathiagali and Mukshpuri, Galiyat",
    period: "2022",
    partners: "With Zufash Consultants, supported by the KP Tourism Department",
    summary: "Fifteen students from Peshawar raised awareness about keeping tourist spots clean, safe and pleasant.",
    body: "PDM and Zufash Consultants launched a drive to promote cleanliness and environmental awareness among local hotels and tourists at popular tourist spots. PDM selected 15 students from Peshawar, who engaged the local community and visitors at places such as Nathiagali and Mukshpuri Top.\n\nDuring the COVID-19 pandemic, the students also shared the government's recommended SOPs with residents and tourists.",
    outcome: "15 students engaged tourists, hotels and residents, and the trip inspired young people from the Tribal Districts.",
    image: "/images/projects/cleanliness-drive-nathiagali-group.jpg",
    gallery: ["/images/projects/cleanliness-drive-nathiagali-trail.jpg", "/images/projects/cleanliness-drive-tourism-department.jpg"],
    source: "Annual Report 2022",
    featured: false,
    published: true,
  },
];

export type TeamSeed = { name: string; designation: string; bio: string; image: string; published: boolean };

// The six published members are the current Team page. The others come from an
// earlier team list in the old database and stay hidden until an admin confirms them.
export const seedTeam: TeamSeed[] = [
  { name: "Ms Zartashia Shah", designation: "Chief Executive Officer", bio: "Leading PDM's mission with dedication, vision, and a commitment to empowering vulnerable communities across Pakistan.", image: "/team/zartashiaceo.png", published: true },
  { name: "Afshan Afridi", designation: "Program Manager – Women Empowerment", bio: "Driving women's empowerment initiatives and overseeing all gender-focused programs at PDM.", image: "/team/afshan.png", published: true },
  { name: "Syed Kashif Iqbal Shah", designation: "Field Operations Manager", bio: "Coordinating ground-level operations and ensuring smooth execution of PDM's community projects.", image: "/team/kashif.png", published: true },
  { name: "Maqsood Ahmad", designation: "Finance & Admin Officer", bio: "Managing organizational finances, donor reporting, and administrative operations with transparency.", image: "/team/maqsood.png", published: true },
  { name: "Mukhtiar Khan", designation: "Livelihood Development Specialist", bio: "Designing and delivering vocational training and livelihood programs for marginalized communities.", image: "/team/mukhtiar.png", published: true },
  { name: "Nida Khan", designation: "Advocate High Court & Executive Member", bio: "Providing legal counsel and executive leadership to advance PDM's mission of justice and community development.", image: "/team/Nida.jpeg", published: true },
  { name: "Jamal Afridi", designation: "Founding Member & Chairman, Board of Directors", bio: "Named in PDM's 2022 and 2023 annual reports as a founding member and chairman of the Board of Directors.", image: "", published: false },
  { name: "Shandana Hameed", designation: "Program Manager", bio: "", image: "", published: false },
  { name: "Ismat Bahar", designation: "Training Coordinator", bio: "", image: "", published: false },
  { name: "Saud Ahmad", designation: "Admin/Logistics Manager", bio: "", image: "", published: false },
  { name: "Kashif Bashir Orakzai", designation: "Admin Officer", bio: "", image: "", published: false },
];

export type GallerySeed = { image: string; caption: string };

export const seedGallery: GallerySeed[] = [
  { image: "/slider/slider2.jpeg", caption: "" },
  { image: "/images/projects/empower-to-lead-jamrud.jpg", caption: "Empower to Lead training workshop, 2022" },
  { image: "/images/projects/cleanliness-drive-nathiagali-group.jpg", caption: "Cleanliness drive participants at Nathiagali, 2022" },
  { image: "/slider/slider4.jpeg", caption: "PDM event with the Directorate General of Sports, Khyber Pakhtunkhwa" },
  { image: "/images/projects/nflp-ceremony.jpg", caption: "National Financial Literacy Program, 2022" },
  { image: "/images/projects/ramzan-packages.jpg", caption: "Ramzan ration packages ready for families" },
  { image: "/slider/slider1.jpeg", caption: "" },
  { image: "/images/projects/nflp-women-session.jpg", caption: "Financial literacy session in Khyber Pakhtunkhwa" },
  { image: "/images/projects/empower-to-lead-session.jpg", caption: "Young women at an Empower to Lead session" },
  { image: "/slider/slider5.jpg", caption: "" },
  { image: "/images/projects/cleanliness-drive-tourism-department.jpg", caption: "Cleanliness drive supported by the KP Tourism Department" },
  { image: "/images/projects/nflp-community-session.jpg", caption: "Financial literacy session with community members" },
];

export type NewsSeed = {
  slug: string; kind: "news" | "publication" | "event"; title: string; summary: string; body: string;
  image: string; file_url: string; location: string; published_at: string; published: boolean;
};

export const seedNews: NewsSeed[] = [
  {
    slug: "annual-report-2023", kind: "publication", title: "PDM Annual Report 2023",
    summary: "A comprehensive overview of PDM's programs, achievements, financial transparency, and community impact during 2023.",
    body: "", image: "/images/reports/report-2023.jpg", file_url: "/reports/Annual%20Report%202023.pdf",
    location: "", published_at: "2024-03-01", published: true,
  },
  {
    slug: "annual-report-2022", kind: "publication", title: "PDM Annual Report 2022",
    summary: "Detailed documentation of PDM's programs, achievements, and financial overview for the year 2022.",
    body: "", image: "/images/reports/report-2022.jpg", file_url: "/reports/Annual%20Report%202022.pdf",
    location: "", published_at: "2023-03-01", published: true,
  },
  // Items from the old /events page. Their details could not be verified, so they
  // are imported as hidden drafts for an admin to confirm or delete.
  { slug: "free-medical-camp-eye-checkups", kind: "event", title: "Free Medical Camp & Eye Checkups", summary: "PDM is organizing a free medical camp providing general checkups, eye screenings, and medicine distribution for underprivileged communities in Peshawar.", body: "", image: "", file_url: "", location: "Peshawar, KP", published_at: "2026-05-15", published: false },
  { slug: "women-entrepreneurship-gala", kind: "event", title: "Women Entrepreneurship Gala", summary: "A special empowering event celebrating women entrepreneurs supported by PDM's livelihood programs — featuring success stories, resource sharing, and networking.", body: "", image: "", file_url: "", location: "Mardan, KP", published_at: "2026-06-10", published: false },
  { slug: "annual-scholarship-distribution-ceremony", kind: "event", title: "Annual Scholarship Distribution Ceremony", summary: "PDM's annual ceremony recognizing and supporting underprivileged students with scholarships and school supplies to encourage continued education.", body: "", image: "", file_url: "", location: "Islamabad", published_at: "2025-12-20", published: false },
  { slug: "flood-relief-supply-distribution", kind: "event", title: "Flood Relief Supply Distribution", summary: "PDM volunteers distributed food packages, tents, and basic necessities to families displaced by flooding in southern KP districts.", body: "", image: "", file_url: "", location: "Nowshera, KP", published_at: "2025-09-01", published: false },
];
