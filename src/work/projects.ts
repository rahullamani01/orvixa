export type Category = "Websites" | "Digital products" | "Experiments"
export interface Project {
  id: string; name: string; category: Category; discipline: string; headline: string
  description: string; service: string; deliverables: string[]; cta: string; interest: string
  credit: string; repo: string; live: string | null; alt: Record<"desktop" | "mobile" | "detail", string>
}

export const projects: Project[] = [
  {
    "id": "portfolio",
    "name": "Personal Portfolio",
    "category": "Websites",
    "discipline": "Personal identity",
    "headline": "Your work deserves its own space.",
    "description": "Rahul Lamani’s personal site introduces his work through a typographic landing page and an expandable project index. Readers can move from a short introduction into a detailed case study.",
    "service": "A genuinely personalised portfolio for students, freelancers, engineers, artists and other professionals. We design around your personality, field, goals and existing work, rather than simply replacing text in a generic template. Your website can be built in the visual direction you choose, with a layout that makes your strongest work easy to discover.",
    "deliverables": [
      "Custom visual direction, colors, typography and layout.",
      "Personal introduction, biography and professional profile.",
      "Project gallery, case studies and achievement presentation.",
      "Education and career timeline, skills and résumé download.",
      "Contact form and professional/social links.",
      "Responsive desktop and mobile design.",
      "Basic SEO metadata and social sharing previews.",
      "Domain setup, deployment and an agreed handover; editing options by scope."
    ],
    "cta": "Build my portfolio",
    "interest": "Personal Portfolio",
    "credit": "Rahul Lamani · Independent portfolio",
    "repo": "https://github.com/rahullamani01/portfolio",
    "live": "https://rahullamani01.github.io/portfolio/",
    "alt": {
      "desktop": "Large pale lettering on the dark editorial portfolio homepage",
      "detail": "Selected work index with the ATLAS case study",
      "mobile": "Stacked terminal illustration and introduction on mobile"
    }
  },
  {
    "id": "blush-bloom",
    "name": "Blush & Bloom",
    "category": "Websites",
    "discipline": "Business and booking",
    "headline": "Give your business a better digital front door.",
    "description": "Blush & Bloom pairs an illustrated salon homepage with a treatment menu and an appointment flow. The public demo uses sample services and times; it does not save real bookings.",
    "service": "A branded website for a salon, clinic, studio or service business that gives customers a clear way to discover services, contact you and, where needed, request or book appointments. The design should feel like your business, not a generic directory listing.",
    "deliverables": [
      "Branded homepage, about, services and pricing pages.",
      "Image gallery, opening hours and location information.",
      "Appointment request or booking flow, with availability rules as agreed.",
      "Contact, WhatsApp and map integration.",
      "Booking administration and notifications if included in scope.",
      "Responsive design, accessibility and basic local SEO foundations.",
      "Deployment, domain assistance and handover."
    ],
    "cta": "Build my business website",
    "interest": "Business Website / Booking",
    "credit": "Manish Yadav · Booking prototype",
    "repo": "https://github.com/manishyadav2812/salon-appointment-system",
    "live": "https://manishyadav2812.github.io/salon-appointment-system/",
    "alt": {
      "desktop": "Salon landing page with illustrated mirror, treatment pricing and booking link",
      "detail": "Six treatments arranged on the salon menu",
      "mobile": "Mobile salon homepage and booking invitation"
    }
  },
  {
    "id": "pixelmoss",
    "name": "Pixelmoss",
    "category": "Websites",
    "discipline": "Creative brand experiences",
    "headline": "A website that feels unmistakably yours.",
    "description": "Pixelmoss is the game-studio site in the Tastehub collection. A pixel-art landscape opens onto a catalogue of illustrated game worlds.",
    "service": "A distinctive brand-led website for independent studios, creative businesses, product launches and campaigns. We use composition, typography, imagery and motion to express your brand while keeping the message clear.",
    "deliverables": [
      "Bespoke art direction and visual design.",
      "Brand-led landing pages and multi-page websites.",
      "Product, service or creative work presentation.",
      "Custom transitions and interactive storytelling.",
      "Responsive layouts and accessible navigation.",
      "Performance-conscious implementation and deployment.",
      "Agreed content and asset handover."
    ],
    "cta": "Build my brand website",
    "interest": "Creative Website",
    "credit": "kushwahayashh · Creative site study",
    "repo": "https://github.com/kushwahayashh/tastehub",
    "live": null,
    "alt": {
      "desktop": "Moonlit mountain landscape on the Pixelmoss landing page",
      "detail": "Pixel-art games including Moss Garden in the studio catalogue",
      "mobile": "Portrait view of the Pixelmoss landscape"
    }
  },
  {
    "id": "distrisense",
    "name": "DistriSense",
    "category": "Digital products",
    "discipline": "Business management",
    "headline": "Bring your business into focus.",
    "description": "DistriSense presents weekly distribution plans for stores and warehouses. These screens use computed results from a bundled synthetic scenario, including a comparison of planning choices.",
    "service": "A tailored dashboard or internal business platform that brings records, operations and reporting into a clearer digital experience. We can design a system around how your team works, helping reduce reliance on scattered spreadsheets and manual processes where appropriate.",
    "deliverables": [
      "Custom dashboard design and information architecture.",
      "Inventory, order or operational management workflows as agreed.",
      "Searchable records, filtering and interactive reporting.",
      "Data import/export and integrations where feasible.",
      "Role-based access and administration where required.",
      "Responsive interface, backend and database development.",
      "Deployment, documentation and agreed support."
    ],
    "cta": "Build my business platform",
    "interest": "Business Dashboard / Internal Tools",
    "credit": "Team Byte Works · Triwizathon prototype",
    "repo": "https://github.com/kushwahayashh/distrisense",
    "live": null,
    "alt": {
      "desktop": "DistriSense risk dial, cost curve and freight chart",
      "detail": "Plan and export view with shipment totals",
      "mobile": "Stacked distribution planning metrics on mobile"
    }
  },
  {
    "id": "ecotrack",
    "name": "EcoTrack",
    "category": "Digital products",
    "discipline": "Web applications",
    "headline": "Turn your idea into something people can use.",
    "description": "SGU EcoTrack brings campus sustainability activities and a tree inventory into one interface. The public static demo displays bundled tree records; account, database and AI services require a backend.",
    "service": "A custom web application for your organisation, startup or community. We help translate an idea into a coherent product with thoughtful user journeys, useful interfaces and the functionality agreed for your audience.",
    "deliverables": [
      "Product discovery, user flows and custom UI design.",
      "Full-stack web application development.",
      "User accounts and data management where needed.",
      "Interactive maps, content and third-party integrations as agreed.",
      "AI-assisted workflows when feasible and appropriate.",
      "Responsive design, error and loading states, testing.",
      "Deployment and documented handover."
    ],
    "cta": "Build my application",
    "interest": "Custom Web Application",
    "credit": "rahullamani01 · Campus application prototype",
    "repo": "https://github.com/rahullamani01/EcoTrack",
    "live": "https://rahullamani01.github.io/EcoTrack/",
    "alt": {
      "desktop": "Green campus homepage with sustainability activities",
      "detail": "Campus tree monitoring view and inventory filters",
      "mobile": "Tree inventory overview on a phone"
    }
  },
  {
    "id": "repolens",
    "name": "RepoLens",
    "category": "Digital products",
    "discipline": "SaaS and custom software",
    "headline": "Complex problems. Simple experiences.",
    "description": "RepoLens turns a public GitHub repository into a readable activity report. This local run shows React’s public repository, with activity charts and a rule-based summary.",
    "service": "A focused software product that makes a specialised workflow easier for its users. Whether you need a first SaaS prototype, an internal tool or a customer-facing portal, we can design the experience around the problem and build the agreed functionality.",
    "deliverables": [
      "Product and MVP planning, interface design and development.",
      "Dashboard, search, filtering and structured information views.",
      "Account management and access controls as scoped.",
      "External API integrations and workflow automation where feasible.",
      "Database, backend and responsive frontend.",
      "Testing, deployment and documented handover.",
      "Subscription or billing integrations only when explicitly agreed."
    ],
    "cta": "Build my software product",
    "interest": "SaaS / Custom Software",
    "credit": "rahullamani01 · Software prototype",
    "repo": "https://github.com/rahullamani01/repolens",
    "live": null,
    "alt": {
      "desktop": "RepoLens report showing activity for the public React repository",
      "detail": "Issue breakdowns and activity charts in RepoLens",
      "mobile": "Repository activity figures in a narrow layout"
    }
  },
  {
    "id": "nokia-snake",
    "name": "Nokia Snake",
    "category": "Experiments",
    "discipline": "Interactive development",
    "headline": "Beyond the conventional website.",
    "description": "A single-page Snake game with a monochrome pixel grid, score display and keyboard or swipe controls. It is an independent experiment with no Nokia affiliation.",
    "service": "A custom interactive experience for a campaign, event, product launch or creative idea. From playful microsites to browser-based demonstrations, we can help make a digital experience more engaging without losing clarity or usability.",
    "deliverables": [
      "Custom browser-based games and interactive prototypes.",
      "Campaign microsites and gamified experiences.",
      "Creative interaction design and motion.",
      "Keyboard and touch controls where appropriate.",
      "Responsive, accessible experience design.",
      "Performance testing, deployment and handover."
    ],
    "cta": "Build something unique",
    "interest": "Interactive Experience",
    "credit": "Rahul Lamani · Independent experiment",
    "repo": "https://github.com/rahullamani01/nokia-snake",
    "live": null,
    "alt": {
      "desktop": "Snake in play on a green pixel grid",
      "detail": "Snake title screen with pixel lettering and start prompt",
      "mobile": "Portrait Snake playfield and score"
    }
  }
]
