/**
 * English dictionary. Spanish lives in the markup (see assets/js/main.js).
 * The object body must stay valid JSON: tools/check_site.py parses it.
 */
window.I18N = {
  "en": {
    "meta": {
      "home": {
        "title": "Oscar Reyes — Backend and software architecture",
        "description": "Electronics-cybernetics engineering student at ULSA. Backend in Go, Python and Rust, hexagonal architecture, and systems that connect hardware to servers."
      },
      "milpa": {
        "title": "Milpa — a hexagonal backend for an agricultural marketplace",
        "description": "Go backend with hexagonal architecture for Milpa, an agricultural marketplace: 79 routes, six roles, WebSocket chat and Elasticsearch search."
      }
    },
    "ui": {
      "skip": "Skip to content",
      "nav": {
        "projects": "Projects",
        "stack": "Stack",
        "timeline": "Background",
        "contact": "Contact"
      },
      "card": {
        "open": "View case study"
      },
      "footer": {
        "built": "Hand-built with HTML, CSS and JavaScript. No frameworks."
      },
      "facts": {
        "role": "Role",
        "context": "Context",
        "stack": "Stack",
        "links": "Links"
      },
      "section": {
        "problem": "The problem",
        "built": "What I built",
        "architecture": "Architecture",
        "decisions": "Technical decisions",
        "evidence": "Evidence"
      },
      "back": "All projects",
      "next": "Next project",
      "link": {
        "repo": "Repository",
        "live": "Live site",
        "client": "Mobile client",
        "docs": "API reference",
        "pypi": "PyPI",
        "landing": "Project site"
      }
    },
    "home": {
      "hero": {
        "eyebrow": "Open to internships and junior roles",
        "role": "Backend and software architecture",
        "lead": "I study Electronics Cybernetics Engineering and bring that foundation to software: APIs with explicit architecture, and systems that connect hardware to servers — from the sensor to the server.",
        "fact": {
          "location": "León, Nicaragua",
          "study": "ULSA · graduating 2027"
        },
        "cta": {
          "projects": "See projects",
          "cv": "Download CV (PDF)"
        }
      },
      "dl": {
        "title": "Profile",
        "status": "open to offers",
        "role": { "label": "Role", "value": "Backend and software architecture" },
        "focus": { "label": "Focus", "value": "APIs, hexagonal architecture, real time" },
        "base": { "label": "Education", "value": "B.Sc. Electronics Cybernetics Engineering, ULSA 2023–2027" },
        "stack": { "label": "Stack" },
        "infra": { "label": "Infra" },
        "langs": { "label": "Languages", "value": "Spanish (native) · English B1" }
      },
      "pillars": {
        "eyebrow": "Approach",
        "title": "How I work",
        "lead": "Three things that repeat in everything I build, whatever the language."
      },
      "pillar1": {
        "title": "Explicit architecture",
        "body": "Ports and adapters, use cases isolated from the framework, injected dependencies. The structure defends itself without an explanation."
      },
      "pillar2": {
        "title": "Sensor to server",
        "body": "An electronics background keeps hardware from being a black box: MQTT, WebSocket, serial protocols and actuator control inside the same system."
      },
      "pillar3": {
        "title": "Verifiable rigour",
        "body": "Tests, versioned migrations, technical documentation and ADRs. Every decision is recorded in the repository, not in the memory of whoever made it."
      },
      "stats": {
        "projects": "projects in detail",
        "routes": "API routes in Milpa",
        "releases": "releases on PyPI",
        "hackathons": "Hackathon Nicaragua editions"
      },
      "projects": {
        "eyebrow": "Work",
        "title": "Projects",
        "lead": "Four real systems, each with its code, its demo and the decisions behind it."
      },
      "stack": {
        "eyebrow": "Tooling",
        "title": "Stack",
        "lead": "What I use regularly. What I only touched shows up inside the projects, not here.",
        "langs": "Languages",
        "backend": "Backend and data",
        "realtime": "Real time and hardware",
        "frontend": "Frontend and clients",
        "infra": "Infrastructure",
        "practices": "Practices",
        "practice": {
          "hexagonal": "Hexagonal architecture",
          "docs": "Technical documentation",
          "migrations": "Versioned migrations"
        }
      },
      "timeline": {
        "eyebrow": "Background",
        "title": "Context",
        "lead": "Where I studied, who I worked with, and what I built outside the classroom.",
        "1": {
          "title": "Hackathon Nicaragua 2026",
          "detail": "Backend for Milpa, an agricultural commerce platform deployed and running in production."
        },
        "2": {
          "title": "Docker-Lens on PyPI",
          "detail": "A tool of my own published as dlens-py: seven releases between June and August."
        },
        "3": {
          "title": "CIDTEA · Universidad Tecnológica La Salle",
          "detail": "Social service hours and Biogestor development, including the migration from a monolith to a decoupled API."
        },
        "4": {
          "title": "ULSA Programming Club",
          "detail": "A space to learn and practice with other students from the programme."
        },
        "5": {
          "title": "Electronics Cybernetics Engineering · ULSA",
          "detail": "Electronics, control and software inside the same degree."
        }
      },
      "contact": {
        "eyebrow": "Contact",
        "title": "Let's talk",
        "lead": "I am looking for internships and junior roles where architecture matters. Write to me by email or find me on GitHub.",
        "email": { "label": "Email" },
        "cv": { "label": "CV", "value": "PDF · one page" },
        "location": { "label": "Location", "value": "León, Nicaragua" }
      }
    },
    "projects": {
      "milpa": {
        "tag": "Hackathon Nicaragua 2026",
        "summary": "Agricultural marketplace connecting producers with buyers. Go backend with hexagonal architecture, 79 routes, WebSocket chat and Elasticsearch search."
      },
      "biogestor": {
        "tag": "CIDTEA · ULSA",
        "summary": "Biodigester monitoring: monolith migration to a Django API with a Next.js client, real-time MQTT ingestion and a biogas prediction model."
      },
      "bombolab": {
        "tag": "Academic project",
        "summary": "Robotic arm kinematics computed in Rust and compiled to WebAssembly, with a 3D visualizer and physical robot control over serial."
      },
      "dockerLens": {
        "tag": "Published tool",
        "summary": "A CLI that finds the database in your docker-compose, resolves its credentials and connects with no manual setup. Published on PyPI."
      }
    },
    "p": {
      "milpa": {
        "tag": "Hackathon Nicaragua 2026 · Agriculture",
        "lead": "An agricultural marketplace connecting fruit and citrus producers with wholesale and retail buyers, without intermediaries. I built the whole server: 79 routes, six roles and real time on a hexagonal architecture.",
        "role": "Backend: server design and implementation",
        "context": "Hackathon Nicaragua 2026 · team",
        "figure": "Milpa's public site at milpa.duckdns.org, explaining the product and linking into the marketplace.",
        "problem": "In Nicaragua producers sell to an intermediary who sets the price: margin is lost along the chain and harvests go to waste. The platform had to carry catalogue, negotiation, chat and transactions on one API, inside a hackathon and without sacrificing architecture for speed.",
        "b1": {
          "t": "REST API with 79 routes under /api/v1",
          "d": "JWT authentication with bcrypt, authorisation middleware and six roles: farmer, three buyer types, administrator and read-only auditor."
        },
        "b2": {
          "t": "Domain in ports and adapters",
          "d": "Use cases isolated from HTTP transport and from the database, with interchangeable adapters for PostgreSQL, Redis, Elasticsearch and the clock."
        },
        "b3": {
          "t": "Real-time chat and matching",
          "d": "A WebSocket channel authenticated per conversation, and automatic conversation creation when a wholesale buyer and a farmer match."
        },
        "b4": {
          "t": "Search and cache",
          "d": "An Elasticsearch index with filters, sorting and pagination; a Redis cache wrapping use cases, with a five-minute TTL and invalidation on writes."
        },
        "b5": {
          "t": "Operable from the first boot",
          "d": "Automatic migrations, test-data seeding, idempotent bootstrap of the first administrator and a search reindex binary."
        },
        "arch": {
          "caption": "Server layers: the transport does not know the domain."
        },
        "dec1": {
          "t": "Hexagonal before framework",
          "d": "chi exists only in the primary adapter: swapping the transport touches neither the domain nor the use cases."
        },
        "dec2": {
          "t": "Two clients, one API",
          "d": "The React web client and the Flutter mobile client consume /api/v1 without duplicating business rules in the client."
        },
        "dec3": {
          "t": "Cache at the use case",
          "d": "Wrapping the use case rather than the repository keeps invalidation where the business rule lives and keeps the database adapter honest."
        },
        "stat1": { "label": "distinct documented routes" },
        "stat2": { "label": "roles with middleware authorisation" },
        "stat3": { "label": "clients on the same API" }
      }
    }
  }
};
