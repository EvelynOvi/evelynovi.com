export type Project = {
  slug: string; name: string; title: string; organization: string; arrangement: string;
  description: string; technologies: string[]; context: string; role: string;
  contributions: { title: string; text: string }[]; outcomes: string[];
};
export const projects: Project[] = [
  {
    slug: "reporting-portal", name: "Data Reporting Portal", title: "Making reporting less manual.", organization: "FMDQ Group", arrangement: "Full-time employment",
    description: "A reporting portal used by over 30 member banks, with automated quote computation, secure file uploads, and telemetry.",
    technologies: ["Workflow automation", "Secure file uploads", "Session-based authorization", "Telemetry"],
    context: "Reporting and document-processing workflows required substantial manual work. Computing final quotes took about 10 hours before automation. The portal supported reporting operations for more than 30 member banks.",
    role: "I owned development and maintenance of the portal during my time as a Fullstack Developer at FMDQ. I worked with operations and compliance teams to translate their requirements into production software.",
    contributions: [
      { title: "Automating computation", text: "I developed automation for reporting and document-processing workflows, including the feature that reduced final quote computation to roughly 20 minutes." },
      { title: "Controlling access", text: "I built secure file-upload pipelines and session-based authorization to support the portal's operational requirements." },
      { title: "Making operations observable", text: "I introduced telemetry to improve observability and produced technical documentation to support knowledge sharing and system continuity." }
    ],
    outcomes: ["Final quote computation reduced from 10 hours to roughly 20 minutes.", "Reported human errors decreased following automation, improving reliability and accuracy.", "Telemetry provided better visibility into the system's behavior.", "The portal was used by over 30 member banks."]
  },
  {
    slug: "oms", name: "OMS", title: "From event to delivery.", organization: "OpenFactor Tech", arrangement: "Contract",
    description: "Engineering contributions to an enterprise Output Management System for events, campaigns, multi-channel notifications, and delivery tracking.",
    technologies: ["C#", "ASP.NET Core", "REST APIs", "RabbitMQ", ".NET Microservices"],
    context: "The Output Management System supports multi-channel customer communications, from event ingestion and campaign management to notification delivery and operational monitoring.",
    role: "As part of my contract work with OpenFactor Tech, I contributed to the system's APIs, event-processing reliability, and campaign workflows. I collaborated with QA, Design, and Frontend teams on integration.",
    contributions: [
      { title: "APIs for the communication lifecycle", text: "I developed REST APIs for events, event types, campaigns, recipients, delivery tracking, and dashboards. The work included pagination, filtering, status management, and analytics capabilities." },
      { title: "Reliable event processing", text: "I implemented schema validation, correlation-based deduplication, asynchronous queue publishing, fallback channel routing, and circuit-breaker monitoring." },
      { title: "Campaign workflows", text: "I developed recipient CSV ingestion, lifecycle management, scheduling, recurring campaigns, campaign history, and four-eyes approval and review workflows." },
      { title: "Integration and quality", text: "I worked with QA, Design, and Frontend teams to test and integrate more than 20 endpoints, resolve integration blockers, refine API contracts, and implement SonarQube quality gates across six microservices." }
    ],
    outcomes: ["Contributed APIs and workflows across event ingestion, campaigns, delivery tracking, and monitoring.", "Collaborated on integration of more than 20 endpoints.", "Helped implement quality gates across six microservices."]
  },
  {
    slug: "godat", name: "GODAT", title: "Connecting the travel workflow.", organization: "OpenFactor Tech", arrangement: "Contract",
    description: "A travel management portal built with .NET microservices, a dedicated identity service, and event-driven messaging.",
    technologies: ["C#", ".NET Microservices", "Azure", "REST APIs", "Event-driven architecture"],
    context: "GODAT brings booking, ticketing, and analytics into a travel management portal. The system uses independently deployable services with asynchronous workflows for notifications and booking confirmations.",
    role: "I designed and built the microservices architecture as part of my contract work with OpenFactor Tech, including identity, booking, ticketing, analytics, and messaging capabilities.",
    contributions: [
      { title: "Independent services", text: "I built independently deployable services using REST APIs and domain-driven design for the booking, ticketing, and analytics domains." },
      { title: "A dedicated identity service", text: "I implemented authentication and role-based access control through a dedicated identity service." },
      { title: "Asynchronous workflows", text: "I implemented event-driven messaging for notifications and booking confirmations, and added centralized logging and observability for monitoring and debugging." }
    ],
    outcomes: ["Built a service-based architecture for booking, ticketing, and analytics.", "Implemented authentication and role-based access control.", "Added asynchronous notifications and centralized observability."]
  },
  {
    slug: "pedcentral", name: "PEDCentral", title: "Keeping documents accountable.", organization: "FMDQ Group", arrangement: "Internal tool / Full-time employment",
    description: "An internal document management application with role-based permissions, audit logging, and version tracking.",
    technologies: ["C#", "ASP.NET Core MVC", "SQL Server"],
    context: "PEDCentral was an internal document management application at FMDQ, supporting document records with controlled access and a traceable history of changes.",
    role: "I built the application during my employment at FMDQ, implementing document management and the supporting permission and tracking features.",
    contributions: [
      { title: "Document management", text: "I built the application's create, read, update, and delete functionality using ASP.NET Core MVC and SQL Server." },
      { title: "Permissions and traceability", text: "I implemented role-based permissions, audit logging, and version tracking to support accountable document management." }
    ],
    outcomes: ["Delivered an internal document management application.", "Implemented role-based permissions, audit logging, and version tracking."]
  }
];
