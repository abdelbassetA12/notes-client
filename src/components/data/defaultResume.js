const defaultResume = {
    personal: {
        firstName: "Alex",
        lastName: "Morgan",
        jobTitle: "Digital Marketing Specialist",
        email: "alex.morgan@example.com",
        phone: "+44 7700 900123",
        website: "alexmorgan.example.com",
        country: "United Kingdom",
        city: "London",
        address: "London, United Kingdom",
        photo: ""
    },

    profile:
        "Results-driven Digital Marketing Specialist with 5+ years of experience in digital strategy, content marketing, SEO, and campaign optimization. Proven ability to increase brand visibility, generate qualified leads, and improve conversion rates through data-driven decisions. Skilled in managing cross-functional projects, analyzing performance metrics, and developing marketing strategies aligned with business objectives.",

    experience: [
        {
            id: "exp-1",
            jobTitle: "Senior Digital Marketing Specialist",
            company: "BrightWave Digital",
            location: "London, United Kingdom",
            startDate: "2023-03",
            endDate: "",
            current: true,
            description:
                "Lead multi-channel digital marketing campaigns to increase brand awareness, engagement, and customer acquisition.",
            achievements: [
                "Increased organic website traffic by 45% within 12 months through SEO and content optimization.",
                "Improved paid advertising conversion rates by 28% through continuous campaign testing.",
                "Managed monthly advertising budgets of up to £25,000 across multiple digital channels.",
                "Collaborated with design, sales, and content teams to deliver integrated marketing campaigns."
            ]
        },
        {
            id: "exp-2",
            jobTitle: "Digital Marketing Executive",
            company: "Nexus Creative Agency",
            location: "Manchester, United Kingdom",
            startDate: "2020-06",
            endDate: "2023-02",
            current: false,
            description:
                "Executed digital marketing strategies for clients across retail, technology, and professional services.",
            achievements: [
                "Managed social media accounts and content calendars for 8 client brands.",
                "Increased average social media engagement by 35% through audience-focused content.",
                "Conducted keyword research, competitor analysis, and website performance audits.",
                "Prepared monthly campaign reports with actionable recommendations for clients."
            ]
        },
        {
            id: "exp-3",
            jobTitle: "Marketing Assistant",
            company: "UrbanEdge Solutions",
            location: "Birmingham, United Kingdom",
            startDate: "2019-01",
            endDate: "2020-05",
            current: false,
            description:
                "Supported the marketing team in content production, campaign coordination, market research, and reporting.",
            achievements: [
                "Assisted in planning and launching email marketing campaigns.",
                "Created promotional content for newsletters, landing pages, and social media.",
                "Organized marketing materials and maintained campaign performance records."
            ]
        }
    ],

    education: [
        {
            id: "edu-1",
            degree: "Bachelor of Arts",
            field: "Marketing and Business Management",
            institution: "University of Manchester",
            location: "Manchester, United Kingdom",
            startDate: "2015-09",
            endDate: "2018-06",
            description:
                "Studied marketing strategy, consumer behavior, business analytics, brand management, and digital communications."
        },
        {
            id: "edu-2",
            degree: "Professional Diploma",
            field: "Digital Marketing",
            institution: "Digital Marketing Institute",
            location: "Online",
            startDate: "2019-01",
            endDate: "2019-06",
            description:
                "Professional training in search engine optimization, digital advertising, social media strategy, and analytics."
        }
    ],

    skills: [
        { id: "skill-1", name: "Digital Marketing", level: 95 },
        { id: "skill-2", name: "SEO & SEM", level: 90 },
        { id: "skill-3", name: "Google Analytics", level: 88 },
        { id: "skill-4", name: "Content Strategy", level: 90 },
        { id: "skill-5", name: "Social Media Marketing", level: 92 },
        { id: "skill-6", name: "Email Marketing", level: 85 },
        { id: "skill-7", name: "Campaign Management", level: 88 },
        { id: "skill-8", name: "Data Analysis", level: 82 },
        { id: "skill-9", name: "Project Management", level: 85 }
    ],

    languages: [
        {
            id: "lang-1",
            name: "English",
            level: "Native"
        },
        {
            id: "lang-2",
            name: "French",
            level: "Professional"
        },
        {
            id: "lang-3",
            name: "Spanish",
            level: "Intermediate"
        }
    ],

    projects: [
        {
            id: "proj-1",
            name: "E-Commerce Growth Campaign",
            role: "Marketing Lead",
            startDate: "2024-02",
            endDate: "2024-06",
            description:
                "Developed an integrated digital marketing campaign for an online retail brand, combining SEO, paid advertising, and email automation.",
            achievements: [
                "Increased online sales by 32% during the campaign period.",
                "Reduced customer acquisition cost by 18% through audience optimization."
            ],
            url: "https://example.com/project-one"
        },
        {
            id: "proj-2",
            name: "Organic Search Optimization",
            role: "SEO Specialist",
            startDate: "2023-05",
            endDate: "2023-10",
            description:
                "Conducted a comprehensive SEO audit and implemented technical improvements, keyword mapping, and a content optimization plan.",
            achievements: [
                "Improved rankings for 25 priority keywords.",
                "Increased organic traffic by 40% over six months."
            ],
            url: "https://example.com/project-two"
        }
    ],

    interests: [
        { id: "interest-1", name: "Technology and Innovation" },
        { id: "interest-2", name: "Photography" },
        { id: "interest-3", name: "Travel and Cultural Discovery" },
        { id: "interest-4", name: "Reading and Continuous Learning" }
    ],

    certificates: [
        
        
    ],

    courses: [
         
        
    ],

    volunteer: [
         
    ],

    awards: [
        
    ],

    publications: [
        
    ],

    organizations: [
       
    ],

    references: [
        
         
    ],

    customSections: [
        
    ]
};

export default defaultResume;



/*

const defaultResume = {
  personal: {
    firstName: "",
    lastName: "",
    jobTitle: "",
    email: "",
    phone: "",
    website: "",
    country: "",
    city: "",
    address: "",
    photo: ""
  },

  profile: "",

  experience: [],

  education: [],

  skills: [],

  languages: [],

  projects: [],

  interests: [],

  certificates: [],

  courses: [],

  volunteer: [],

  awards: [],

  publications: [],

  organizations: [],

  references: [],

  customSections: [],
};

export default defaultResume;
*/