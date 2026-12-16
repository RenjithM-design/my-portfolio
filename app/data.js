// All portfolio content lives here. Edit this file to update the site.

export const site = {
  name: "Renjith M",
  role: "UI/UX & Graphic Designer",
  location: "Palakkad, Kerala",
  title: "Renjith M Portfolio",
  description:
    "Portfolio of Renjith M, UI/UX & Graphic Designer: Webflow and Framer templates, client websites and mobile app screens.",
  avatar: "/img/renjith-avatar-2.webp",
  portrait: "/img/renjith-portrait.webp",
  // resume on Google Drive (shared as "Anyone with the link")
  resumeUrl: "https://drive.google.com/file/d/1CQb-ZDvzcZqAQdBD_YiuEaU-opaB5IxJ/view?usp=sharing",
  resumeImage: "/img/resume-2.webp",
  copyright: "© 2026 Renjith M — All rights reserved",
};

export const links = {
  email: "renjith95m@gmail.com",
  phone: "+919048159678",
  phoneDisplay: "+91 90481 59678",
  linkedin: "https://www.linkedin.com/in/renjith-m",
  linkedinHandle: "renjith-m",
  behance: "https://www.behance.net/renjithm",
  behanceHandle: "renjithm",
};

export const nav = {
  links: [
    { label: "Work", href: "/#work" },
    { label: "About", href: "/#about" },
    { label: "Experience", href: "/#experience" },
    { label: "Behance", href: "/#behance" },
  ],
  menu: [
    { label: "Home", href: "/#top" },
    { label: "All projects", href: "/projects" },
    { label: "About", href: "/#about" },
    { label: "Experience", href: "/#experience" },
    { label: "Behance", href: "/#behance" },
    { label: "Contact", href: "/#contact" },
  ],
};

export const hero = {
  badge: "UI/UX & Graphic Designer · Available for projects",
  titleTop: "Design that",
  titleBottom: "feels effortless.",
  leadStrong: "UI/UX & Graphic Designer with 7+ years of experience.",
  lead: "I design Webflow and Framer templates, client websites and mobile app screens, from wireframes to developer-ready handoff.",
  cta: "See selected work →",
};

export const work = {
  title: "Latest projects",
  text: "Webflow templates I've designed, from research and wireframes to a launch-ready build.",
  cta: "View all projects →",
  // how many projects appear in the hero stack / home grid
  featuredCount: 4,
};

export const projectsPage = {
  titleGrey: "Selected",
  title: "projects",
  text: "Webflow website templates I designed for crypto, agency, healthcare, beauty, electrical, manufacturing and roofing businesses.",
};

export const about = {
  statement: "From client brief to developer-ready handoff, I design websites, templates and app screens that",
  statementGrey: "look polished and feel easy to use.",
  marqueeLabel: "What I do",
  marquee: [
    { label: "Product Design", icon: "/img/icons/product-design.svg" },
    { label: "Data-driven Design", icon: "/img/icons/data-driven-design.svg" },
    { label: "Design Systems", icon: "/img/icons/design-systems.svg" },
    { label: "Prototyping", icon: "/img/icons/prototyping.svg" },
    { label: "AI Workflows", icon: "/img/icons/ai-workflows.svg" },
    { label: "Interaction Design", icon: "/img/icons/interaction-design.svg" },
    { label: "Figma to Code", icon: "/img/icons/figma-to-code.svg" },
    { label: "UX Research", icon: "/img/icons/ux-research.svg" },
  ],
};

export const aboutMyself =
  "UI/UX & Graphic Designer with 7+ years of experience in Webflow and Framer templates, client websites, mobile app screens and brand assets. Strong in Figma design systems, responsive web design and developer-ready handoff.";

export const numbers = [
  { value: "7+", label: "Years of experience" },
  { value: "20+", label: "Templates shipped" },
  { value: "5+", label: "Client websites" },
];

export const skills = [
  "UI/UX Design",
  "Web Design",
  "SaaS Design",
  "Mobile App UI",
  "Responsive Design",
  "Landing Pages",
  "User Flows",
  "Wireframing",
  "Prototyping",
  "Interaction Design",
  "Dashboard Design",
  "UX Research",
  "Usability Testing",
  "Design Systems",
  "Brand & Graphic Design",
  "Illustration",
  "Motion Design",
  "Design QA",
  "Developer Handoff",
];

export const tools = [
  { name: "Figma", logo: "/img/logos/figma.png" },
  { name: "Photoshop", logo: "/img/logos/photoshop.png" },
  { name: "Illustrator", logo: "/img/logos/illustrator.png" },
  { name: "Adobe XD", logo: "/img/logos/xd.svg" },
  { name: "Framer", logo: "/img/logos/framer.png" },
  { name: "ChatGPT", logo: "/img/logos/chatgpt.png" },
  { name: "Claude", logo: "/img/logos/claude.png" },
  { name: "Lovable", logo: "/img/logos/lovable.png" },
];

export const experience = [
  {
    when: "Jan 2026 – Present",
    what: "Senior UI/UX Designer — VictorFlow, Coimbatore",
    text: "Owned design of 20+ Webflow and Framer templates and 5+ client websites, reviewed work from 3+ designers and ran design QA on every build.",
  },
  {
    when: "Jan 2024 – Dec 2025",
    what: "Web Designer — VictorFlow, Coimbatore",
    text: "Designed responsive Webflow and Framer templates and Figma component libraries, cutting repeat design effort by ~30% and dev revisions by ~20%.",
  },
  {
    when: "Jan 2021 – Dec 2023",
    what: "Graphic & UI Designer — VictorFlow, Coimbatore",
    text: "Designed 30+ social media creatives, device and print mockups, dashboards and mobile app UI kits in Figma.",
  },
  {
    when: "Aug 2018 – Dec 2020",
    what: "Graphic Designer — Cyberspace Builder, Coimbatore",
    text: "Designed 20+ business card, resume, greeting card and invoice templates, plus printable planners.",
  },
];

export const education = [
  {
    when: "2013 – 2016",
    what: "Bachelor of Computer Applications (BCA)",
    text: "SS Arts and Science College, Pollachi–Coimbatore.",
  },
];

export const behance = {
  titleGrey: "Latest work",
  title: "on Behance.",
  cta: "View Behance profile ↗",
  // New Behance posts show up on their own: the site reads this RSS feed and refreshes it
  // at most every 10 minutes. The items below are the fallback when the feed can't be reached,
  // and supply the hand-picked title, text and sharper image for posts they match.
  feed: "https://www.behance.net/feeds/user?username=renjithm",
  refreshSeconds: 600,
  max: 12,
  items: [
    { title: "VoltsFlow", text: "Electrician Webflow template", image: "/img/be-voltsflow.webp", href: "https://www.behance.net/gallery/259746305/VoltsFlow-Electrician-Webflow-Template" },
    { title: "SecureFlow", text: "Cybersecurity Webflow template", image: "/img/be-secureflow.webp", href: "https://www.behance.net/gallery/259745585/SecureFlow-Cybersecurity-Webflow-Template" },
    { title: "dizpatch", text: "Food delivery app UI/UX", image: "/img/be-dizpatch.webp", href: "https://www.behance.net/gallery/259687729/dizpatch-Food-Delivery-App-UIUX-Case-Study" },
    { title: "Fieldly", text: "Smart farm dashboard UI/UX", image: "/img/be-fieldly.webp", href: "https://www.behance.net/gallery/259685931/Fieldly-Smart-Farm-Management-Dashboard-UIUX" },
    { title: "GrassFlow", text: "Landscaping Webflow template", image: "/img/be-grassflow.webp", href: "https://www.behance.net/gallery/259646729/GrassFlow-Landscaping-Gardening-Webflow-Template" },
    { title: "Ruchi", text: "Food delivery app UI/UX", image: "/img/be-ruchi.webp", href: "https://www.behance.net/gallery/259645103/Ruchi-Food-Delivery-App-UIUX-Case-Study" },
  ],
};

// Hidden in the original design (show: false). Set show: true to display it.
export const services = {
  show: false,
  titleGrey: "Here's what I can",
  title: "help you with.",
  text: "From UX research and wireframes to polished UI and design QA, I cover the whole process so your product feels considered at every step.",
  items: [
    { title: "Website design", text: "Responsive websites and landing pages designed from your requirements, with a clear structure and polished visual design.", timeline: "2–4 weeks", image: "/img/svc-website.webp" },
    { title: "Webflow & Framer", text: "Webflow and Framer templates and client sites, with reusable components and design QA so the build matches the design.", timeline: "2–3 weeks", image: "/img/svc-webflow.webp" },
    { title: "Mobile app UI", text: "User flows, wireframes and clean app screens in Figma, with prototypes and a developer-ready handoff.", timeline: "3–5 weeks", image: "/img/svc-mobile.webp" },
    { title: "Design systems", text: "Figma design systems with components, variants, auto layout and style guides that keep every page consistent.", timeline: "2–3 weeks", image: "/img/svc-system.webp" },
  ],
};

export const footer = {
  title: "Let's design",
  titleGrey: "incredible work together.",
};

// Projects: shown in the hero stack, home grid (first `work.featuredCount`), /projects and /projects/[id].
// caseStudy.gallery rows refer to keys in `images`.
export const projects = [
  {
    id: "bitflow",
    title: "BitFlow",
    category: "Crypto & blockchain",
    platform: "Webflow",
    live: "https://bitflow-template.webflow.io/home",
    images: {
      thumb: "/img/bitflow-thumb.webp",
      h1: "/img/bitflow-h1.webp",
      g1: "/img/bitflow-g1.webp",
      ov: "/img/bitflow-ov.webp",
      ap1: "/img/bitflow-ap1b.webp",
      ap2: "/img/bitflow-ap2b.webp"
    },
    caseStudy: {
      meta: [
        { label: "Type", value: "Webflow template" },
        { label: "Industry", value: "Crypto & blockchain" },
        { label: "Pages", value: "8 pages + 5 utility" }
      ],
      intro: "BitFlow is a Webflow website template I designed for crypto and blockchain brands: trading apps, wallets and portfolio tools that need to look secure, modern and easy to understand.",
      challenge: "Crypto products ask people to trust them with their money. The website had to make security and credibility obvious within seconds, explain wallets, trading and data protection in simple words, and still give template buyers every page they need to launch: product, pricing, careers, blog and contact.",
      results: [
        "Trust signals sit right after the hero: a 55,000+ believers badge, global investor partners and a clear security message.",
        "Real app screens, not abstract crypto art, show the product working, so features are easy to understand at a glance.",
        "Every page is built from one set of shared components, so buyers can change content and colours without breaking the layout."
      ],
      stats: [
        { value: "11", label: "Sections on the home page" },
        { value: "8", label: "Main pages, Home to Blog" },
        { value: "5", label: "Utility pages, incl. style guide" },
        { value: "3", label: "Steps in the workflow story" }
      ],
      process: [
        { title: "Research & content planning", text: "Studied how crypto and fintech sites build trust, then listed the content a crypto brand needs: product, security, pricing, proof and news." },
        { title: "Information architecture", text: "Planned eight main pages and five utility pages, and ordered the home page from promise to proof to pricing." },
        { title: "Wireframing", text: "Sketched each section in low fidelity in Figma to balance text, app screens and calls to action before any visual design." },
        { title: "Visual design & components", text: "Designed the deep-blue hero, glass 3D icons and light card sections, then turned them into reusable components with variants and auto layout." },
        { title: "Webflow build & design QA", text: "Worked with the developers on the Webflow build and checked every page on desktop, tablet and mobile against the design." }
      ],
      approach: "A dark, deep-blue hero with a soft spotlight and glowing glass 3D objects sets a premium, secure mood. Feature, pricing and news sections switch to light sky-blue cards with generous spacing, while a black security band breaks the rhythm. Rounded corners, clean sans-serif type and bright blue buttons keep everything friendly and consistent.",
      impact: "BitFlow gives crypto teams a complete, responsive website they can launch quickly. The shared components and style guide keep new pages consistent, and the clear structure makes a complex product feel simple for first-time visitors.",
      conclusion: "BitFlow turns a complex, trust-heavy product into a calm, clear website. It shows how I work: understand the audience, design a consistent system, and stay close to development until the live site matches the design.",
      gallery: {
        hero: [["h1"]],
        afterStats: [["thumb", "g1"]],
        afterProcess: [["ov"]],
        afterApproach: [["ap1", "ap2"]]
      }
    }
  },
  {
    id: "glowflow",
    title: "GlowFlow",
    category: "Skincare ecommerce",
    platform: "Webflow",
    live: "https://glowflow-template.webflow.io/home",
    images: {
      thumb: "/img/glowflow-thumb.webp",
      h1: "/img/glowflow-h1.webp",
      g1: "/img/glowflow-g1.webp",
      ov: "/img/glowflow-ov.webp",
      ap1: "/img/glowflow-ap1b.webp",
      ap2: "/img/glowflow-ap2b.webp"
    },
    caseStudy: {
      meta: [
        { label: "Type", value: "Webflow template" },
        { label: "Industry", value: "Skincare & beauty" },
        { label: "Pages", value: "7 pages + 5 utility" }
      ],
      intro: "GlowFlow is a Webflow ecommerce template I designed for skincare and beauty brands that sell products online and also take salon or spa bookings.",
      challenge: "Beauty shoppers decide with their eyes. GlowFlow needed to feel premium and soft, show products beautifully, and combine a full shop with services and appointment booking, without the page feeling busy.",
      results: [
        "Large product photography on warm, soft backgrounds makes every product look premium.",
        "Categories, new arrivals and best sellers guide shoppers quickly from browsing to the cart.",
        "Services and booking sit beside the shop, so one site serves both product sales and salon visits."
      ],
      stats: [
        { value: "15", label: "Sections on the home page" },
        { value: "7", label: "Main pages, incl. shop" },
        { value: "6", label: "Beauty services featured" },
        { value: "4", label: "Product categories on home" }
      ],
      process: [
        { title: "Research & content planning", text: "Studied beauty and skincare stores and listed the essentials: categories, products, services, booking, reviews and news." },
        { title: "Information architecture", text: "Planned the shop, appointment and content pages, and ordered the home page from hero to categories, services and products." },
        { title: "Wireframing", text: "Sketched product grids and the services layout to give products room while keeping prices and buttons clear." },
        { title: "Visual design & components", text: "Designed the peach and deep maroon palette, decorative serif headings and pill-shaped service cards as reusable components." },
        { title: "Webflow build & design QA", text: "Reviewed the Webflow ecommerce build, cart and booking flow on desktop, tablet and mobile." }
      ],
      approach: "Soft peach and cream backgrounds with deep maroon buttons create a warm, luxurious feel. A decorative serif gives headings an elegant beauty-brand voice, while clean product photography, thin borders and rounded pill cards keep the shop light and easy to browse.",
      impact: "GlowFlow gives beauty brands a ready online store with booking built in, so they can sell products and fill appointments from one site.",
      conclusion: "GlowFlow shows how I combine an elegant brand mood with a practical ecommerce structure.",
      gallery: {
        hero: [["h1"]],
        afterStats: [["thumb", "g1"]],
        afterProcess: [["ov"]],
        afterApproach: [["ap1", "ap2"]]
      }
    }
  },
  {
    id: "healiflow",
    title: "HealiFlow",
    category: "Healthcare",
    platform: "Webflow",
    live: "https://healiflow-template.webflow.io/home",
    images: {
      thumb: "/img/healiflow-thumb.webp",
      h1: "/img/healiflow-h1.webp",
      g1: "/img/healiflow-g1.webp",
      ov: "/img/healiflow-ov.webp",
      ap1: "/img/healiflow-ap1b.webp",
      ap2: "/img/healiflow-ap2b.webp"
    },
    caseStudy: {
      meta: [
        { label: "Type", value: "Webflow template" },
        { label: "Industry", value: "Healthcare" },
        { label: "Pages", value: "8 pages + 5 utility" }
      ],
      intro: "HealiFlow is a Webflow website template I designed for hospitals, clinics and doctors who need a calm, trustworthy site where patients can find care and book quickly.",
      challenge: "Healthcare visitors are often worried and in a hurry. The site needed to build trust at once, explain specialties simply, and put appointment booking within reach on every screen, while still giving clinics pages for doctors, services, pricing and blog.",
      results: [
        "A booking form sits right under the hero, so patients can request an appointment without hunting for it.",
        "Specialties, doctors and patient reviews are presented in simple cards that are easy to scan.",
        "Repeated booking calls to action and a clear navigation keep the next step obvious on every page."
      ],
      stats: [
        { value: "15", label: "Sections on the home page" },
        { value: "8", label: "Main pages, Home to Contact" },
        { value: "3", label: "Featured medical specialties" },
        { value: "5", label: "Utility pages, incl. style guide" }
      ],
      process: [
        { title: "Research & content planning", text: "Reviewed clinic and hospital websites and listed what patients look for first: services, doctors, booking and reviews." },
        { title: "Information architecture", text: "Planned eight main pages and ordered the home page from trust to services, doctors, reviews and booking." },
        { title: "Wireframing", text: "Wireframed the hero, booking form and service cards to keep booking visible early on every screen size." },
        { title: "Visual design & components", text: "Chose a calm medical blue with clean sans type, arched photo frames and soft light-blue panels, built as reusable components." },
        { title: "Webflow build & design QA", text: "Checked forms, cards and navigation on the built site across desktop, tablet and mobile." }
      ],
      approach: "A bright, friendly medical blue with white space keeps the site calm and clean. Arched photo frames and soft light-blue panels make the layout feel caring rather than clinical, and a geometric sans with strong headings keeps every message clear.",
      impact: "HealiFlow helps clinics launch a professional, patient-friendly website with booking, doctors and services ready from day one.",
      conclusion: "HealiFlow shows how I design for trust and speed: clear structure, calm visuals and the most important action always within reach.",
      gallery: {
        hero: [["h1"]],
        afterStats: [["thumb", "g1"]],
        afterProcess: [["ov"]],
        afterApproach: [["ap1", "ap2"]]
      }
    }
  },
  {
    id: "lumoflow",
    title: "LumoFlow",
    category: "Creative agency",
    platform: "Webflow",
    live: "https://lumoflow-template.webflow.io/home",
    images: {
      thumb: "/img/lumoflow-thumb.webp",
      h1: "/img/lumoflow-h1.webp",
      g1: "/img/lumoflow-g1.webp",
      ov: "/img/lumoflow-ov.webp",
      ap1: "/img/lumoflow-ap1b.webp",
      ap2: "/img/lumoflow-ap2b.webp"
    },
    caseStudy: {
      meta: [
        { label: "Type", value: "Webflow template" },
        { label: "Industry", value: "Creative agency" },
        { label: "Pages", value: "6 pages + 5 utility" }
      ],
      intro: "LumoFlow is a Webflow website template I designed for digital agencies, creative studios, startups and B2B service teams that want their own brand to look as bold as the work they sell.",
      challenge: "An agency site has to prove taste in the first screen and then turn that attention into enquiries. LumoFlow needed a striking, image-led look, room to show case studies and services in depth, and clear pricing and contact paths, all without feeling like a generic business theme.",
      results: [
        "A full-bleed violet hero with an oversized light serif headline gives agencies an instantly memorable first impression.",
        "Portfolio, services, process and pricing sections tell the agency story in a clear order, from proof to offer to contact.",
        "Dark and light sections built from shared components let buyers restyle the whole site from a few colour and type settings."
      ],
      stats: [
        { value: "14", label: "Sections on the home page" },
        { value: "6", label: "Main pages, Home to Contact" },
        { value: "5", label: "Services cards with imagery" },
        { value: "4", label: "Steps in the process story" }
      ],
      process: [
        { title: "Research & positioning", text: "Studied premium agency and studio sites and listed what buyers need: portfolio, services, process, pricing, FAQ and articles." },
        { title: "Information architecture", text: "Planned six main pages and five utility pages, and ordered the home page from bold promise to proof, offer and contact." },
        { title: "Wireframing", text: "Sketched the hero, portfolio grid and services layout in low fidelity to balance large imagery with readable text." },
        { title: "Visual design & components", text: "Created the electric violet palette, oversized serif display type and dark service cards, then built them as reusable components." },
        { title: "Webflow build & design QA", text: "Reviewed the Webflow build, including background video and scroll interactions, on desktop, tablet and mobile." }
      ],
      approach: "Electric violet gradients and soft portrait photography set a confident, fashion-led mood. An elegant thin serif in uppercase carries the big headlines, while a friendly sans keeps body text easy to read. Black sections with a violet corner glow hold services and pricing, and light grey cards keep stats and partners calm.",
      impact: "LumoFlow gives agencies a polished, story-driven website they can launch quickly and make their own, with every key page ready from portfolio to pricing.",
      conclusion: "LumoFlow shows how I balance strong visual identity with a clear structure that guides visitors from first impression to enquiry.",
      gallery: {
        hero: [["h1"]],
        afterStats: [["thumb", "g1"]],
        afterProcess: [["ov"]],
        afterApproach: [["ap1", "ap2"]]
      }
    }
  },
  {
    id: "voltsflow",
    title: "VoltsFlow",
    category: "Electrical services",
    platform: "Webflow",
    live: "https://voltsflow-template.webflow.io/home",
    images: {
      thumb: "/img/voltsflow-thumb.webp",
      h1: "/img/voltsflow-h1.webp",
      g1: "/img/voltsflow-g1.webp",
      ov: "/img/voltsflow-ov.webp",
      ap1: "/img/voltsflow-ap1b.webp",
      ap2: "/img/voltsflow-ap2b.webp"
    },
    caseStudy: {
      meta: [
        { label: "Type", value: "Webflow template" },
        { label: "Industry", value: "Electrical services" },
        { label: "Pages", value: "8 pages + 6 service" }
      ],
      intro: "VoltsFlow is a Webflow ecommerce template I designed for electricians and home-service businesses that take service requests and also sell products online.",
      challenge: "People looking for an electrician want to know quickly that a company is safe, reliable and affordable, and how to reach it. VoltsFlow needed fast contact paths, clear services and pricing, real project proof and a working shop.",
      results: [
        "A quick service form in the hero lets visitors request help in seconds.",
        "Services, a four-step work process and recent projects explain the work and build confidence.",
        "Three pricing plans with a monthly and annual toggle, plus a shop and cart, turn interest into bookings and sales."
      ],
      stats: [
        { value: "15", label: "Sections on the home page" },
        { value: "8", label: "Main pages, incl. shop" },
        { value: "6", label: "Service detail pages" },
        { value: "3", label: "Pricing plans with toggle" }
      ],
      process: [
        { title: "Research & content planning", text: "Reviewed trade and home-service sites and listed what customers need: services, trust, pricing, projects and fast contact." },
        { title: "Information architecture", text: "Planned eight main pages and six service pages, and placed contact and quote options at every key point." },
        { title: "Wireframing", text: "Wireframed the hero with its service form, the service cards and the pricing table for quick scanning." },
        { title: "Visual design & components", text: "Paired strong job-site photography with bold orange calls to action and blue accents, built as reusable cards and sections." },
        { title: "Webflow build & design QA", text: "Checked the forms, pricing toggle, shop and cart on the built site across all screen sizes." }
      ],
      approach: "Real job-site photography with a dark overlay makes the hero feel professional and grounded. Bright safety-orange buttons and electric-blue accents point to every action, while white cards, simple line icons and a clean sans keep services and pricing easy to compare.",
      impact: "VoltsFlow gives service businesses a complete website that captures leads, shows their work and sells products, ready to launch.",
      conclusion: "VoltsFlow shows how I design conversion-focused service sites where the next step is always clear.",
      gallery: {
        hero: [["h1"]],
        afterStats: [["thumb", "g1"]],
        afterProcess: [["ov"]],
        afterApproach: [["ap1", "ap2"]]
      }
    }
  },
  {
    id: "industryflow",
    title: "IndustryFlow",
    category: "Manufacturing",
    platform: "Webflow",
    live: "https://industryflow-template.webflow.io/home",
    images: {
      thumb: "/img/industryflow-thumb.webp",
      h1: "/img/industryflow-h1.webp",
      g1: "/img/industryflow-g1.webp",
      ov: "/img/industryflow-ov.webp",
      ap1: "/img/industryflow-ap1b.webp",
      ap2: "/img/industryflow-ap2b.webp"
    },
    caseStudy: {
      meta: [
        { label: "Type", value: "Webflow template" },
        { label: "Industry", value: "Manufacturing" },
        { label: "Pages", value: "9 pages + 5 utility" }
      ],
      intro: "IndustryFlow is a Webflow website template I designed for manufacturing, construction and industrial companies that serve clients across many sectors.",
      challenge: "Industrial companies need to look established and capable, explain several areas of work, and make it easy to request a quote. IndustryFlow needed a strong, credible look with room for services, projects, locations, team and careers.",
      results: [
        "A three-slide hero introduces manufacturing, construction and resources, each with a quote button.",
        "Service cards for solar energy, automotive, construction and aviation show range at a glance.",
        "A world map with office details and employee count makes the company feel established and global."
      ],
      stats: [
        { value: "11", label: "Sections on the home page" },
        { value: "9", label: "Main pages, incl. team and careers" },
        { value: "4", label: "Industries in the services grid" },
        { value: "3", label: "Hero slides" }
      ],
      process: [
        { title: "Research & content planning", text: "Studied industrial and construction company sites and listed the content they rely on: services, projects, reach, quotes and careers." },
        { title: "Information architecture", text: "Planned nine main pages and ordered the home page from capability to services, process, reach, projects and quote." },
        { title: "Wireframing", text: "Wireframed the hero slider, services grid and map section to balance large photography with clear facts." },
        { title: "Visual design & components", text: "Combined industrial photography, bold orange accents and fine vertical grid lines into a strong, structured system." },
        { title: "Webflow build & design QA", text: "Reviewed the slider, forms and responsive layouts on the built site across devices." }
      ],
      approach: "Dramatic industrial photography sets a powerful tone, and a single bold orange marks every action. Thin vertical grid lines run behind the content to give the page an engineered, structured feel, while a sturdy sans and square cards keep it practical.",
      impact: "IndustryFlow gives industrial businesses a credible, complete website that presents their capabilities and generates quote requests.",
      conclusion: "IndustryFlow shows how I turn a complex, multi-sector business into a clear and confident website.",
      gallery: {
        hero: [["h1"]],
        afterStats: [["thumb", "g1"]],
        afterProcess: [["ov"]],
        afterApproach: [["ap1", "ap2"]]
      }
    }
  },
  {
    id: "rooflow",
    title: "RooFlow",
    category: "Roofing services",
    platform: "Webflow",
    live: "https://rooflow-template.webflow.io/home",
    images: {
      thumb: "/img/rooflow-thumb.webp",
      h1: "/img/rooflow-h1.webp",
      g1: "/img/rooflow-g1.webp",
      ov: "/img/rooflow-ov.webp",
      ap1: "/img/rooflow-ap1b.webp",
      ap2: "/img/rooflow-ap2b.webp"
    },
    caseStudy: {
      meta: [
        { label: "Type", value: "Webflow template" },
        { label: "Industry", value: "Roofing services" },
        { label: "Pages", value: "8 pages + 5 utility" }
      ],
      intro: "RooFlow is a Webflow website template I designed for roofing companies and contractors who want to stand out from typical trade websites.",
      challenge: "Most roofing sites look the same. RooFlow needed a bold, memorable look that still covers what customers need: services, past projects, a simple process, reviews and a fast quote request.",
      results: [
        "A 3D orange ROOF headline on black gives the brand an unforgettable first screen.",
        "Services, selected projects and a clear step-by-step process explain the work in plain language.",
        "A free-quote form with a rating and reviews turns visitors into enquiries."
      ],
      stats: [
        { value: "11", label: "Sections on the home page" },
        { value: "8", label: "Main pages, incl. team and pricing" },
        { value: "4", label: "Roofing services featured" },
        { value: "5", label: "Utility pages, incl. style guide" }
      ],
      process: [
        { title: "Research & content planning", text: "Looked at roofing and contractor sites and listed the essentials: services, projects, process, reviews and quotes." },
        { title: "Information architecture", text: "Planned eight main pages and ordered the home page from bold promise to services, projects, process and quote." },
        { title: "Wireframing", text: "Wireframed the hero, services row and project cards to keep big visuals with short, clear text." },
        { title: "Visual design & components", text: "Designed the black and safety-orange system with 3D lettering, line icons and large project photo cards." },
        { title: "Webflow build & design QA", text: "Checked the built site, quote form and project pages on desktop, tablet and mobile." }
      ],
      approach: "A dark, black base with bright roof-tile orange gives RooFlow a bold, modern edge. A 3D orange ROOF wordmark anchors the hero, a technical grotesk with double-slash labels adds character, and large project photos with thin outlines keep the work in focus.",
      impact: "RooFlow gives roofing businesses a distinctive, ready-to-launch website that looks premium and makes requesting a quote easy.",
      conclusion: "RooFlow shows how a strong visual idea can make a trade business stand out while staying clear and useful.",
      gallery: {
        hero: [["h1"]],
        afterStats: [["thumb", "g1"]],
        afterProcess: [["ov"]],
        afterApproach: [["ap1", "ap2"]]
      }
    }
  }
];
