export interface Project {
  slug: string;
  name: string;
  repo: string;
  url: string;
  language: string;
  languageColor: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface ExperienceItem {
  commit: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

export const PORTFOLIO = {
  name: "Sritam Behera",
  handle: "sritambehera",
  domain: "sritambehera.com",
  role: "Software Engineer",
  headline: "Systems, AI inference routing & native developer tools.",
  location: "India",
  status: "online — open to impactful engineering work",
  email: "sritambehera110@gmail.com",
  github: "https://github.com/sritambehera",

  // Add LinkedIn, X/Twitter, or resume links here anytime.
  socials: [
    {
      label: "github",
      handle: "github.com/sritambehera",
      url: "https://github.com/sritambehera",
    },
    // {
    //   label: "linkedin",
    //   handle: "linkedin.com/in/your-handle",
    //   url: "https://linkedin.com/in/your-handle",
    // },
    // {
    //   label: "x",
    //   handle: "@yourhandle",
    //   url: "https://x.com/yourhandle",
    // },
  ] as SocialLink[],

  about: [
    "I'm a software engineer based in India focused on building fast, reliable systems — spanning LLM inference routing in Go, backend microservices in Java & Spring Boot, and native macOS utilities in Swift.",
    "I enjoy working close to the metal where latency, ergonomics, and architecture matter: turning complex networking, routing, or platform problems into clean, minimal software.",
  ],

  focusAreas: [
    {
      label: "AI Inference & Systems",
      detail: "Request routing, reverse proxies, low-latency Go services",
    },
    {
      label: "Backend Architecture",
      detail: "Microservices, REST APIs, distributed workflows in Java & Go",
    },
    {
      label: "Native & Developer Tools",
      detail: "Menu-bar macOS utilities in Swift, CLI tooling & web apps",
    },
  ],

  projects: [
    {
      slug: "llm-d-router",
      name: "llm-d-router",
      repo: "sritambehera/llm-d-router",
      url: "https://github.com/sritambehera/llm-d-router",
      language: "Go",
      languageColor: "#00ADD8",
      summary:
        "Intelligent entry point and request router for LLM inference workloads, designed for efficient traffic steering across distributed model serving backends.",
      highlights: [
        "High-throughput request routing built in Go",
        "Designed around modern distributed LLM inference architectures",
      ],
      tags: ["Go", "LLM Inference", "Routing", "Distributed Systems"],
    },
    {
      slug: "tab-cast",
      name: "tab-cast",
      repo: "sritambehera/tab-cast",
      url: "https://github.com/sritambehera/tab-cast",
      language: "Swift",
      languageColor: "#F05138",
      summary:
        "Lightweight native macOS menu-bar app for crisp, low-latency wireless Android tablet screen mirroring — engineered specifically for Galaxy Tab S9 Ultra workflows.",
      highlights: [
        "Zero-bloat native macOS menu-bar experience in Swift",
        "High-quality wireless display streaming workflow",
      ],
      tags: ["Swift", "macOS", "Menu Bar App", "Wireless Display"],
    },
    {
      slug: "logistics-api-suite",
      name: "freight-api-suite",
      repo: "sritambehera/loadsApi",
      url: "https://github.com/sritambehera/loadsApi",
      language: "Java",
      languageColor: "#B07219",
      summary:
        "Modular Spring Boot microservice suite covering freight load discovery, carrier bidding, booking orchestration, and transporter management APIs.",
      highlights: [
        "Decoupled domain services (loads, bidding, booking, transporter)",
        "Clean RESTful service design built with Java & Spring Boot",
      ],
      tags: ["Java", "Spring Boot", "Microservices", "REST APIs"],
    },
  ] as Project[],

  stack: {
    languages: ["Go", "Java", "Swift", "TypeScript", "Python", "C++"],
    systems_and_backend: [
      "Spring Boot",
      "REST & gRPC",
      "Reverse Proxies",
      "Distributed Systems",
      "SQL & NoSQL",
    ],
    frontend_and_native: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "SwiftUI / AppKit",
    ],
    infra_and_tooling: [
      "Docker",
      "Linux",
      "Git & GitHub Actions",
      "Cloudflare DNS",
    ],
  },

  // Uncomment and fill in your roles — the Experience section renders automatically once populated.
  experience: [
    // {
    //   commit: "a1b2c3d",
    //   role: "Software Engineer",
    //   company: "Company Name",
    //   period: "2024 — Present",
    //   location: "India",
    //   summary: "Building scalable backend services and developer infrastructure.",
    //   highlights: [
    //     "Key engineering achievement or system shipped",
    //     "Latency / reliability / scale improvement",
    //   ],
    // },
  ] as ExperienceItem[],
} as const;
