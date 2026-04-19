# Repository layout (IT3030 PAF — Smart Campus Operations Hub)

## Top level

| Path | Purpose |
|------|---------|
| `pom.xml` | Spring Boot 3 parent project (Java 17, Web, Data MongoDB, Validation, Lombok, MapStruct). |
| `client/` | **React (Vite + TypeScript)** SPA required by the assignment. Builds into `src/main/resources/static/`. |
| `src/main/java/` | Spring Boot application code. |
| `src/main/resources/` | `application.properties` + **static web assets** (produced by `npm run build` in `client/`). |
| `src/test/` | JVM tests (`@SpringBootTest`). |
| `.github/workflows/ci.yml` | GitHub Actions: Maven verify + MongoDB service; client `npm ci` + `npm run build`. |
| `docs/` | Architecture and module mapping (this folder). |
| `SmartCampus_Resources_API.postman_collection.json` | Postman examples for Module A API. |

## Backend packages (`com.smartcampus`)

```
com.smartcampus
├── SmartCampusApplication.java          # Bootstrap
├── config/                              # Cross-cutting Spring configuration
│   ├── MongoConfig.java                 # Auditing + repository scan
│   └── WebConfig.java                   # CORS for /api/**
├── common/                              # Shared across future modules
│   ├── api/ApiResponse.java             # Success envelope
│   └── exception/                       # GlobalExceptionHandler, ErrorResponse
├── catalogue/                           # ★ Module A (implemented)
│   ├── domain/                          # Resource entity + enums
│   ├── persistence/                     # MongoRepository
│   ├── dto/                             # Request/response DTOs
│   ├── mapper/                          # MapStruct
│   ├── service/                         # ResourceService + impl
│   ├── web/                             # ResourceController → /api/resources
│   └── exception/ResourceNotFoundException.java
├── platform/web/RootController.java     # GET / API discovery + favicon
└── modules/                             # Placeholder packages for assignment scope
    ├── booking/                         # Module B (package-info only)
    ├── ticketing/                       # Module C
    ├── notification/                    # Module D
    └── identity/                        # Module E (OAuth / RBAC)
```

## Frontend (`client/src`)

```
client/src/
├── main.tsx                 # React root
├── App.tsx                  # Top-level shell (routes can be added for B–E)
├── styles/global.css        # Design system (copied/build pipeline from Vite)
├── shared/
│   ├── api/                 # HTTP helpers + resourcesApi.ts
│   └── types/               # api.ts, resource.ts (aligned with Java DTOs)
└── features/
    └── catalogue/           # Module A UI only
        ├── components/      # FilterBar, ResourceCard, ResourceModal, StatStrip
        └── pages/           # CataloguePage.tsx
```

**Rule:** Add new assignment modules as `features/<module>/` on the client and `com.smartcampus.<module>` or `com.smartcampus.modules.<module>` on the server.

## Build order

1. `cd client && npm ci && npm run build` — emits hashed `index.html` + `assets/*` into `src/main/resources/static/`.
2. `mvn clean package` — packages the Spring Boot jar including static assets.

For UI development without rebuilding the jar each time: run API on `:8080` and `cd client && npm run dev` (Vite proxies `/api` to the backend).
