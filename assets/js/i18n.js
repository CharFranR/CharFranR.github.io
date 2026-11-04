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
      },
      "biogestor": {
        "title": "Biogestor — a Django REST API for biodigester monitoring",
        "description": "Django 4.2 REST API with JWT and role-based access, a Next.js 14 client, real-time MQTT ingestion, a Gompertz model and PDF reports for biodigester monitoring at CIDTEA."
      },
      "bombolab": {
        "title": "Bombolab — robot kinematics in Rust, WebAssembly and Arduino",
        "description": "Kinematics core in Rust compiled to WebAssembly, with a React and Three.js visualizer, command-line tools and control of a physical robot over serial."
      },
      "dockerLens": {
        "title": "Docker-Lens — a CLI that connects to the database in your docker-compose",
        "description": "A Rust and Python CLI that detects PostgreSQL, MySQL, MariaDB, MongoDB or SQLite in a docker-compose, resolves the credentials, finds the container IP and connects with no manual configuration."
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
        "guide": "Documentation",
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
      },
      "biogestor": {
        "tag": "CIDTEA · ULSA",
        "lead": "A biodigester monitoring system for CIDTEA. The original monolith was split into a Django 4.2 REST API with JWT authentication and an independent Next.js 14 client; sensor readings arrive over MQTT and the browser receives them over WebSocket.",
        "role": "Backend development, product owner and frontend in training",
        "context": "CIDTEA — Universidad Tecnológica La Salle, social service hours",
        "figure": "The API reference published on GitHub Pages.",
        "problem": "The original system was a monolith: the interface, the business rules and the sensor readings lived in the same process, so every change deployed the whole thing and the two sides could not move at their own pace. A biodigester is also monitored while the data arrives: without an expected production figure to compare against, a single reading does not say whether the process is working well.",
        "b1": {
          "t": "Django 4.2 REST API with JWT",
          "d": "Token authentication and role-based access. The client consumes only the API, with no business rules duplicated on the other side."
        },
        "b2": {
          "t": "Independent Next.js 14 client",
          "d": "A TypeScript application deployed separately from the backend: the API contract is the only coupling between the two units."
        },
        "b3": {
          "t": "Readings over MQTT, delivery over WebSocket",
          "d": "The sensors publish to Mosquitto and the backend translates those messages to WebSocket, so the browser never talks to the broker."
        },
        "b4": {
          "t": "Management modules",
          "d": "CRUD for fills, sensors, inventory and calibrations on the same API."
        },
        "b5": {
          "t": "Gompertz model and automatic reports",
          "d": "The model estimates biogas production and compares real against expected; reports are generated as PDF automatically."
        },
        "arch": {
          "caption": "Deployables: the API and the client are separate processes."
        },
        "dec1": {
          "t": "Decouple the API before scaling",
          "d": "The contract was fixed first and the client was built against it: backend and frontend became independent units instead of growing inside the same process."
        },
        "dec2": {
          "t": "MQTT at the edge, WebSocket in the browser",
          "d": "The backend subscribes to the broker and forwards over WebSocket, so the browser never connects to Mosquitto and the sensors keep a single entry point."
        },
        "dec3": {
          "t": "Product owner to fix the scope",
          "d": "Scope was agreed with CIDTEA before writing code: which modules were in, which stayed out and in what order they shipped."
        },
        "stat1": { "label": "management modules" },
        "stat2": { "label": "independently deployable units" },
        "stat3": { "label": "predictive model (Gompertz)" }
      },
      "bombolab": {
        "tag": "Academic project · FABRI",
        "lead": "Academic project on robot kinematics and dynamics. The computation core is written in Rust and compiled to WebAssembly for the 3D visualizer; the same core drives a physical arm over serial.",
        "role": "Kinematics core in Rust and Arduino firmware",
        "context": "Academic project on robot kinematics and dynamics",
        "figure": "Output of the kinematics core for a static-state test pose.",
        "problem": "The kinematics of a serial arm are solved with matrices, but the result can only be checked if it can also be seen and moved. The project had to cover forward kinematics, inverse kinematics and the jacobian, feed a 3D visualizer and drive the physical robot, without three separate implementations of the same computation.",
        "b1": {
          "t": "Serial chain with Denavit-Hartenberg",
          "d": "Robots modelled as chains of revolute, prismatic and twist joints, described with Denavit-Hartenberg parameters in the Craig convention."
        },
        "b2": {
          "t": "Forward kinematics validated",
          "d": "End-effector position and orientation are checked by finite differences."
        },
        "b3": {
          "t": "Inverse kinematics in two stages",
          "d": "A damped least squares position solver (3×n) and an analytical orientation solver for a 2-DOF wrist."
        },
        "b4": {
          "t": "3×n jacobian and drawing mode",
          "d": "A geometric jacobian validated numerically, and a drawing mode with a pose generator and adaptive orientation."
        },
        "b5": {
          "t": "One core, three consumers",
          "d": "The crate is compiled with wasm-pack and consumed by the React and Three.js visualizer; the dh-solve, quaternion-solve and serial-test tools cover the rest, and the Arduino Nano receives interpolated servo and 75 mm parallel gripper motion over USB at 115200 baud."
        },
        "arch": {
          "caption": "One core in Rust and three consumers: browser, command line and robot."
        },
        "dec1": {
          "t": "Rust at the centre",
          "d": "The maths needs determinism and speed, and WebAssembly lets the exact same code run inside the browser."
        },
        "dec2": {
          "t": "Decisions recorded as ADRs",
          "d": "The documentation is an mdBook with ADRs, not just commented functions: the singularity gate and the serial protocol measured in microseconds each have their own rationale."
        },
        "dec3": {
          "t": "Validate with numbers, not screenshots",
          "d": "The solvers are checked with numerical tests instead of reviewing screenshots of the visualizer."
        },
        "stat1": { "label": "numerical cores: forward, inverse and jacobian" },
        "stat2": { "label": "core shared by visualizer and CLI" },
        "stat3": { "label": "physical robot driven over serial" }
      },
      "dockerLens": {
        "tag": "Published tool · PyPI",
        "lead": "A tool published on PyPI as dlens-py under the MIT licence. It reads docker-compose.yml, detects the database, resolves the container IP through the Docker API and opens a session with no manual configuration.",
        "role": "Author of the whole tool",
        "context": "Personal project",
        "figure": "The landing page with the install command.",
        "problem": "Working with the database in a docker-compose means repeating the same steps: find the service, copy user, password, database and port, work out the container IP and open a client. That data already lives in the file and in the Docker daemon, so the manual work only adds chances to get it wrong.",
        "b1": {
          "t": "Heuristic engine detection",
          "d": "The file is scored service by service until it recognises PostgreSQL, MySQL, MariaDB, MongoDB or SQLite."
        },
        "b2": {
          "t": "Credentials read from the service",
          "d": "User, password, database and port come from the service definition itself."
        },
        "b3": {
          "t": "Container IP through the Docker API",
          "d": "Resolution uses the native Docker API through bollard, not the output of the Docker CLI."
        },
        "b4": {
          "t": "One adapter per engine",
          "d": "The psql and mysql clients, the MongoDB driver and rusqlite bundled in the binary for SQLite."
        },
        "b5": {
          "t": "Rust core with a Python interface",
          "d": "The Rust 2024 core is exposed through PyO3, with a Click CLI providing the info, tables, query, export-csv and export-sqlite subcommands."
        },
        "arch": {
          "caption": "From file to session: detection, container IP, adapter per engine and CLI."
        },
        "dec1": {
          "t": "Rust core through PyO3",
          "d": "The Rust binary does the work and distribution stays a Python package: pip install ergonomics are kept without giving up the core."
        },
        "dec2": {
          "t": "Fail with a clear message",
          "d": "When detection does not recognise the engine, the tool explains what it found and what it expected instead of printing the exception trace."
        },
        "dec3": {
          "t": "Publish early",
          "d": "The tool shipped to PyPI from the first version: seven releases between 0.1.0 and 1.0.6, guided by feedback from real users."
        },
        "stat1": { "label": "published releases" },
        "stat2": { "label": "supported engines" },
        "stat3": { "label": "install command (pip install dlens-py)" }
      }
    }
  }
};
