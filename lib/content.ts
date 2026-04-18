export type NavItem = {
  label: string;
  href: string;
};

export type Service = {
  title: string;
  slug: string;
  summary: string;
  points: string[];
  image: string;
};

export type Project = {
  title: string;
  slug: string;
  status: "Ongoing" | "Completed";
  image: string;
  description: string;
};

export type Client = {
  name: string;
  logo: string;
};

export type NewsItem = {
  title: string;
  slug: string;
  image: string;
  summary: string;
};

export const site = {
  name: "MAGE",
  legalName: "Mohammed A. Al Qurman Gen. Cont. Est.",
  title: "MOHAMMED A. AL QURMAN GEN. CONT. EST.",
  tagline: "Contracting, construction, and engineering services across Saudi Arabia.",
  logo: "https://mage-sa.com/images/logo.png",
  founded: "2006",
  founder: "Mohammed A. Marae Al Yami",
  location: "Abqaiq, Kingdom of Saudi Arabia",
  website: "www.mage-sa.com",
  email: "info@mage-sa.com",
  phone: "013-5652 545",
  fax: "013-5662621",
  address:
    "P. O. Box: 46, Abqaiq-33261-3556, Al Madina Area, King Faisal St., Kingdom Of Saudi Arabia"
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Programs", href: "/programs" },
  { label: "Gallery", href: "/gallery" },
  { label: "News & Events", href: "/news" },
  { label: "Contact", href: "/contact" }
];

export const legacyNavigationGroups = [
  {
    title: "About Us",
    items: [
      "Introduction",
      "Mission & Vision",
      "General Manager Message",
      "Organizational Chart",
      "List of Manpower",
      "List of Equipment"
    ]
  },
  {
    title: "Product & Service",
    items: [
      "Civil Engineering",
      "Mechanical Engineering",
      "Electrical Engineering",
      "Equipment Rental"
    ]
  },
  {
    title: "Project",
    items: ["Ongoing Project", "Completed Project", "Project Pictures"]
  },
  {
    title: "Programs",
    items: ["Safety Program", "QA/QC Program"]
  }
];

export const companyIntro = [
  "MOHAMMED AL QURMAN GEN. CONT. EST. is a dynamic and professionally managed organization having business interests throughout the Kingdom of Saudi Arabia in the field of contracting, construction, and engineering.",
  "Our philosophy is to efficiently market our services with good quality in order to sustain a long term business relation with our suppliers, customers, and end-users.",
  "MOHAMMAD AL QURMAN GENERAL CONTRACTING ESTABLISHMENT was established in the year 2006 by its founder Mohammed A. Marae Al Yami and operates from Abqaiq, Kingdom of Saudi Arabia.",
  "Our main asset is our credibility and excellent reputation gained over the years in the market. Since the start, we have continuously worked hard to stand firmly and have attained a unique identity in this field.",
  "We are committed to providing and maintaining high standards, with products and services selected for quality and reliability."
];

export const missionVision = [
  {
    title: "Mission",
    text: "MAGE Co. is about to build on its own reputation for integrity, excellence, and leadership as the nation's finest contracting company."
  },
  {
    title: "Vision",
    text: "To sustain long term business relationships with suppliers, customers, and end-users through reliable contracting, construction, and engineering services."
  }
];

export const services: Service[] = [
  {
    title: "Civil Engineering",
    slug: "civil-engineering",
    summary:
      "Civil works connected to roads, asphalting, trenching, fencing, right of way preparation, and site development.",
    points: ["Asphalting", "Fencing", "Trenching", "Right of way preparation"],
    image: "https://mage-sa.com/images/slide/1429032019.jpg"
  },
  {
    title: "Mechanical Engineering",
    slug: "mechanical-engineering",
    summary:
      "Mechanical works and site execution support reflected in the legacy Mechanical Works project category.",
    points: ["Mechanical Works", "Welding", "Pipeline support", "Site execution"],
    image: "https://mage-sa.com/images/product_category_six/1427453700.jpg"
  },
  {
    title: "Electrical Engineering",
    slug: "electrical-engineering",
    summary:
      "Electrical works connected to terminal poles, circuit breakers, main breakers, and street lighting.",
    points: ["Terminal poles", "Circuit breakers", "Main breakers", "Street lighting"],
    image: "https://mage-sa.com/images/product_category_six/1489556374.jpg"
  },
  {
    title: "Equipment Rental",
    slug: "equipment-rental",
    summary:
      "Rental support for drilling rigs, cranes, dozers, and other heavy equipment shown in the legacy project gallery.",
    points: ["Drilling rig machine", "Crane equipment", "Dozers", "Heavy equipment"],
    image: "https://mage-sa.com/images/slide/1489557321.jpg"
  }
];

export const heroSlides = [
  {
    title: "Drilling Rig Machine",
    image: "https://mage-sa.com/images/slide/1489557321.jpg"
  },
  {
    title: "Fencing",
    image: "https://mage-sa.com/images/slide/1429032435.jpg"
  },
  {
    title: "Sand loading & Sand Removal",
    image: "https://mage-sa.com/images/slide/1429032426.jpg"
  },
  {
    title: "Rock breaking",
    image: "https://mage-sa.com/images/slide/1429032411.jpg"
  },
  {
    title: "OSB new yard at Hawiyah",
    image: "https://mage-sa.com/images/slide/1429032106.jpg"
  }
];

export const ongoingProjects: Project[] = [
  {
    title: "Asphalting Hawiyah GOSP-2",
    slug: "asphalting-hawiyah-gosp-2",
    status: "Ongoing",
    image: "https://mage-sa.com/images/product_category_five/1427453228.jpg",
    description: "Ongoing project gallery item from the legacy website."
  },
  {
    title: "Asphalting at Hawiyah",
    slug: "asphalting-at-hawiyah",
    status: "Ongoing",
    image: "https://mage-sa.com/images/product_category_five/1427453205.jpg",
    description: "Ongoing project gallery item from the legacy website."
  },
  {
    title: "Crane equipment",
    slug: "crane-equipment",
    status: "Ongoing",
    image: "https://mage-sa.com/images/product_category_five/1427453180.jpg",
    description: "Ongoing project gallery item from the legacy website."
  },
  {
    title: "Hawiyah gosp-2",
    slug: "hawiyah-gosp-2",
    status: "Ongoing",
    image: "https://mage-sa.com/images/product_category_five/1427453164.jpg",
    description: "Ongoing project gallery item from the legacy website."
  },
  {
    title: "Manual excavation",
    slug: "manual-excavation",
    status: "Ongoing",
    image: "https://mage-sa.com/images/product_category_five/1427453146.jpg",
    description: "Ongoing project gallery item from the legacy website."
  },
  {
    title: "Pipe",
    slug: "pipe",
    status: "Ongoing",
    image: "https://mage-sa.com/images/product_category_five/1427453102.jpg",
    description: "Ongoing project gallery item from the legacy website."
  },
  {
    title: "Pipe1",
    slug: "pipe1",
    status: "Ongoing",
    image: "https://mage-sa.com/images/product_category_five/1427453089.jpg",
    description: "Ongoing project gallery item from the legacy website."
  },
  {
    title: "Pipeline2",
    slug: "pipeline2",
    status: "Ongoing",
    image: "https://mage-sa.com/images/product_category_five/1427453071.jpg",
    description: "Ongoing project gallery item from the legacy website."
  },
  {
    title: "Pipeline3",
    slug: "pipeline3",
    status: "Ongoing",
    image: "https://mage-sa.com/images/product_category_five/1427453050.jpg",
    description: "Ongoing project gallery item from the legacy website."
  },
  {
    title: "Pipeline",
    slug: "pipeline",
    status: "Ongoing",
    image: "https://mage-sa.com/images/product_category_five/1427453027.jpg",
    description: "Ongoing project gallery item from the legacy website."
  },
  {
    title: "Pipeline1",
    slug: "pipeline1",
    status: "Ongoing",
    image: "https://mage-sa.com/images/product_category_five/1427452997.jpg",
    description: "Ongoing project gallery item from the legacy website."
  },
  {
    title: "Sand removal under pipeline",
    slug: "sand-removal-under-pipeline",
    status: "Ongoing",
    image: "https://mage-sa.com/images/product_category_five/1427452974.jpg",
    description: "Ongoing project gallery item from the legacy website."
  }
];

export const completedProjects: Project[] = [
  {
    title: "sdgm 1034",
    slug: "sdgm-1034",
    status: "Completed",
    image: "https://mage-sa.com/images/product_category_six/1489556639.JPG",
    description: "Completed project gallery item from the legacy website."
  },
  {
    title: "TERMINAL POLE",
    slug: "terminal-pole",
    status: "Completed",
    image: "https://mage-sa.com/images/product_category_six/1489556374.jpg",
    description: "Completed project gallery item from the legacy website."
  },
  {
    title: "Warehouse",
    slug: "warehouse",
    status: "Completed",
    image: "https://mage-sa.com/images/product_category_six/1427453984.jpg",
    description: "Completed project gallery item from the legacy website."
  },
  {
    title: "Asphalting Hawiyah GOSP2",
    slug: "asphalting-hawiyah-gosp2",
    status: "Completed",
    image: "https://mage-sa.com/images/product_category_six/1427453959.jpg",
    description: "Completed project gallery item from the legacy website."
  },
  {
    title: "Parking area udhailiyah",
    slug: "parking-area-udhailiyah",
    status: "Completed",
    image: "https://mage-sa.com/images/product_category_six/1427453911.jpg",
    description: "Completed project gallery item from the legacy website."
  },
  {
    title: "fencing",
    slug: "fencing",
    status: "Completed",
    image: "https://mage-sa.com/images/product_category_six/1427453886.jpg",
    description: "Completed project gallery item from the legacy website."
  },
  {
    title: "Pipeline",
    slug: "completed-pipeline",
    status: "Completed",
    image: "https://mage-sa.com/images/product_category_six/1427453871.jpg",
    description: "Completed project gallery item from the legacy website."
  },
  {
    title: "Circuit breakers",
    slug: "circuit-breakers",
    status: "Completed",
    image: "https://mage-sa.com/images/product_category_six/1427453846.jpg",
    description: "Completed project gallery item from the legacy website."
  },
  {
    title: "dozer",
    slug: "dozer",
    status: "Completed",
    image: "https://mage-sa.com/images/product_category_six/1427453831.jpg",
    description: "Completed project gallery item from the legacy website."
  },
  {
    title: "Hawiyah asphalting",
    slug: "hawiyah-asphalting",
    status: "Completed",
    image: "https://mage-sa.com/images/product_category_six/1427453793.jpg",
    description: "Completed project gallery item from the legacy website."
  },
  {
    title: "Maaden road",
    slug: "maaden-road",
    status: "Completed",
    image: "https://mage-sa.com/images/product_category_six/1427453773.jpg",
    description: "Completed project gallery item from the legacy website."
  },
  {
    title: "Main breaker",
    slug: "main-breaker",
    status: "Completed",
    image: "https://mage-sa.com/images/product_category_six/1427453744.jpg",
    description: "Completed project gallery item from the legacy website."
  },
  {
    title: "Street lightning",
    slug: "street-lightning",
    status: "Completed",
    image: "https://mage-sa.com/images/product_category_six/1427453722.jpg",
    description: "Completed project gallery item from the legacy website."
  },
  {
    title: "Mechanical Works",
    slug: "mechanical-works",
    status: "Completed",
    image: "https://mage-sa.com/images/product_category_six/1427453700.jpg",
    description: "Completed project gallery item from the legacy website."
  },
  {
    title: "Prepare for New Yard Camp",
    slug: "prepare-for-new-yard-camp",
    status: "Completed",
    image: "https://mage-sa.com/images/product_category_six/1427453672.jpg",
    description: "Completed project gallery item from the legacy website."
  },
  {
    title: "Welding for New Yard Camp",
    slug: "welding-for-new-yard-camp",
    status: "Completed",
    image: "https://mage-sa.com/images/product_category_six/1427453622.jpg",
    description: "Completed project gallery item from the legacy website."
  }
];

export const allProjects = [...ongoingProjects, ...completedProjects];

export const clients: Client[] = [
  {
    name: "Sceco",
    logo: "https://mage-sa.com/images/product_category_seven/1428090942.png"
  },
  {
    name: "Saudi-Aramco",
    logo: "https://mage-sa.com/images/product_category_seven/1428090922.gif"
  },
  {
    name: "Sabic",
    logo: "https://mage-sa.com/images/product_category_seven/1428090873.jpg"
  },
  {
    name: "Royal Commission",
    logo: "https://mage-sa.com/images/product_category_seven/1428090842.jpg"
  }
];

export const programs = [
  {
    title: "Safety Program",
    slug: "safety-program",
    summary:
      "The main objective of this program is to undertake and minimize incidents and accidents during job execution.",
    image: "https://mage-sa.com/images/prog_detail/1427134927.jpg",
    sections: [
      {
        heading: "Introduction",
        paragraphs: [
          "The main objective of this program is to undertake and minimize all incidents and accidents during the execution of job. To be functional and responsible in all kind of programs insist procedures outline. With safety and loss prevention program, it initiates self-awareness among personnel's and its Management, Supervision and Workers."
        ]
      },
      {
        heading: "Safety Policies",
        quote:
          "Human Life is visible and interact. It is visible when unexpected things happen, and it prevent interaction when things already done. Life is the most important asset of all mankind.",
        paragraphs: [
          "Mohammed A. Al Qurman Gen. Cont. Est. believes that all accidents and incidents can be & shall be prevented. This requires a pro-active involvement of all persons throughout all phases of the projects."
        ],
        bullets: [
          "Provide Orientation about awareness, duties and responsibilities and safety prevention policy before designation.",
          "Explicit statement and follow Health Safety and Environment Plan during the procurement phase."
        ]
      }
    ]
  },
  {
    title: "QA/QC Program",
    slug: "qa-qc-program",
    summary:
      "The quality control and assurance program complies with project standards and client contract specifications.",
    image: "https://mage-sa.com/images/prog_detail/1427135671.jpg",
    sections: [
      {
        heading: "To our valued clients",
        paragraphs: [
          "The quality control and assurance program of MOHAMMED A. AL QURMAN GEN. CONT. EST. is complying the Project Standards and contract specification of the client.",
          "The quality control and quality assurance of the project will be applying throughout the beginning and the completion of the project. Inspection and approval of quality program produces appropriately in all operations. Subject for client audits or internal audit within the guidelines of approved QA/QC plan and procedures. Proper implementation will be ensured by the engineering department and site personnel.",
          "MOHAMMED A. AL QURMAN GEN. CONT. EST. management are maintaining and effect of construction quality control program and the responsibility to uphold the highest quality standard during the construction stages.",
          "Based on MOHAMMED A. AL QURMAN GEN. CONT. EST. experience gained during the last eight years of construction business, the construction operation needs"
        ],
        bullets: ["Qualified, motivated and dedicated manpower."]
      }
    ]
  }
];

export const newsItems: NewsItem[] = [
  {
    title: "News & Events 2",
    slug: "news-events-2",
    image: "https://mage-sa.com/images/news_ev/1427455404.jpg",
    summary: "Latest news and events item preserved from the legacy website."
  },
  {
    title: "News & Events 1",
    slug: "news-events-1",
    image: "https://mage-sa.com/images/news_ev/1427455389.jpg",
    summary: "Latest news and events item preserved from the legacy website."
  }
];

export const trustStats = [
  {
    label: "Established",
    value: 2006,
    suffix: "",
    detail: "Serving contracting and engineering needs from Abqaiq."
  },
  {
    label: "Service Categories",
    value: services.length,
    suffix: "",
    detail: "Civil, mechanical, electrical, and equipment rental."
  },
  {
    label: "Project Gallery Items",
    value: allProjects.length,
    suffix: "+",
    detail: "Ongoing and completed work preserved from the legacy site."
  },
  {
    label: "Client Names",
    value: clients.length,
    suffix: "",
    detail: "Clients listed in the previous MAGE website."
  }
];

export const trustIndicators = [
  "Credibility and excellent reputation",
  "Good quality and reliability",
  "Long term business relationships",
  "Quality and performance focus"
];
