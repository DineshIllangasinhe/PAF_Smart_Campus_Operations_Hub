# PAF Smart Campus Operations Hub (IT3030)

Smart Campus Operations Hub aligned with **SLIIT IT3030 PAF Assignment 2026**: **Spring Boot REST API** + **React (Vite, TypeScript)** client with implemented baseline modules A, B, C, D, and E.

**Docs:** [`docs/FOLDER_STRUCTURE.md`](docs/FOLDER_STRUCTURE.md) · [`docs/IT3030_MODULE_MAP.md`](docs/IT3030_MODULE_MAP.md)

---

## Tech stack

| Layer | Technology |
|-------|------------|
| API | Java 17, Spring Boot 3.2.5, Spring Web, Spring Data MongoDB, Jakarta Validation, Lombok, MapStruct |
| UI | React 18, Vite 5, TypeScript (under `client/`) |
| CI | GitHub Actions (`.github/workflows/ci.yml`) — MongoDB service + `mvn verify`, client `npm ci` + `npm run build` |

---

## Repository layout (summary)

```
PAF_Smart_Campus_Operations_Hub/
├── client/                         # React SPA (assignment-required client)
│   ├── package.json
│   └── src/
│       ├── features/catalogue/   # Module A UI
│       ├── shared/api|types/     # API client + DTO types
│       └── styles/global.css
├── docs/                           # Architecture & module map for report/viva
├── src/main/java/com/smartcampus/
│   ├── SmartCampusApplication.java
│   ├── config/                     # Mongo, CORS
│   ├── common/                     # ApiResponse, global exception handling
│   ├── catalogue/                  # ★ Module A (Facilities & Assets)
│   ├── platform/web/               # RootController (GET /)
│   └── modules/{booking,ticketing,notification,identity}/  # Modules B–E (baseline APIs)
├── src/main/resources/
│   ├── application.properties
│   └── static/                     # Built by: cd client && npm run build (Vite → here)
└── pom.xml
```

---

## Prerequisites

- Java 17+, Maven 3.8+
- Node.js 18+ (for building the React client)
- MongoDB (Atlas URI in `application.properties`, or override with `SPRING_DATA_MONGODB_URI`)

---

## Run locally

### 1) API + bundled React (production-style)

```bash
cd client
npm ci
npm run build          # writes Vite output to src/main/resources/static/
cd ..
mvn spring-boot:run
```

Open **http://localhost:8080/** for API JSON discovery, **http://localhost:8080/index.html** for the React app (same origin → no CORS issues).

### 2) Hot-reload UI (development)

Terminal A: `mvn spring-boot:run`  
Terminal B: `cd client && npm run dev` → **http://localhost:5173** (Vite proxies `/api` to `8080`).

---

## API Endpoints

### Resource CRUD

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/resources` | Create a new resource |
| `GET` | `/api/resources` | List all resources |
| `GET` | `/api/resources/{id}` | Get resource by ID |
| `PUT` | `/api/resources/{id}` | Update resource by ID |
| `DELETE` | `/api/resources/{id}` | Delete resource by ID |

### Search & Filtering

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/resources/search?type=LAB` | Filter by type (see `ResourceType` enum) |
| `GET` | `/api/resources/search?capacity=50` | Filter by minimum capacity |
| `GET` | `/api/resources/search?location=Building A` | Filter by location (partial match) |

### Module B — Booking Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/bookings` | Create booking request (`PENDING`) |
| `GET` | `/api/bookings/my?userId=u1` | View a user's bookings |
| `GET` | `/api/bookings?status=APPROVED` | Admin-style list/filter bookings |
| `PATCH` | `/api/bookings/{id}/approve` | Approve pending booking |
| `PATCH` | `/api/bookings/{id}/reject` | Reject pending booking |
| `PATCH` | `/api/bookings/{id}/cancel?cancelledByUserId=u1` | Cancel booking |

### Module C — Maintenance & Incident Ticketing

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/tickets` | Create incident ticket (`OPEN`) |
| `GET` | `/api/tickets/my?userId=u1` | User's tickets |
| `GET` | `/api/tickets?status=IN_PROGRESS` | Filter all tickets by status |
| `PATCH` | `/api/tickets/{id}` | Update status/assignment/resolution |
| `POST` | `/api/tickets/{id}/comments` | Add comment |
| `GET` | `/api/tickets/{id}/comments` | List ticket comments |
| `DELETE` | `/api/tickets/comments/{commentId}?requesterUserId=u1` | Delete own comment |

### Module D — Notifications

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/notifications?userId=u1` | Get user notifications |
| `PATCH` | `/api/notifications/{id}/read?userId=u1` | Mark one as read |
| `PATCH` | `/api/notifications/read-all?userId=u1` | Mark all as read |

### Module E — Identity / Roles (baseline)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/identity/users` | Create app user with role |
| `GET` | `/api/identity/users` | List users |
| `PATCH` | `/api/identity/users/{id}/role` | Change user role |
| `PATCH` | `/api/identity/users/{id}/deactivate` | Deactivate user |

---

## Request Payload Example

```json
{
  "name": "Computer Lab A1",
  "type": "LAB",
  "capacity": 60,
  "location": "Building A, Floor 2",
  "status": "ACTIVE",
  "availableFrom": "08:00",
  "availableTo": "20:00"
}
```

## Response Format

```json
{
  "success": true,
  "message": "Resource created successfully",
  "data": {
    "id": "664a1f2e3b4c5d6e7f8a9b0c",
    "name": "Computer Lab A1",
    "type": "LAB",
    "capacity": 60,
    "location": "Building A, Floor 2",
    "status": "ACTIVE",
    "availableFrom": "08:00",
    "availableTo": "20:00",
    "createdAt": "2026-04-19T10:30:00Z",
    "updatedAt": "2026-04-19T10:30:00Z"
  },
  "timestamp": "2026-04-19T10:30:00Z"
}
```

## Error Response Format

```json
{
  "status": 404,
  "error": "Not Found",
  "message": "Resource not found with id: 664a1f2e3b4c5d6e7f8a9b0c",
  "path": "/api/resources/664a1f2e3b4c5d6e7f8a9b0c",
  "timestamp": "2026-04-19T10:30:00Z"
}
```

## Validation Error Response

```json
{
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed. Please check the provided fields.",
  "path": "/api/resources",
  "validationErrors": [
    {
      "field": "name",
      "rejectedValue": "",
      "message": "Resource name must not be blank"
    },
    {
      "field": "capacity",
      "rejectedValue": -5,
      "message": "Capacity must be a positive number"
    }
  ],
  "timestamp": "2026-04-19T10:30:00Z"
}
```

---

## Postman Collection

Import `SmartCampus_Resources_API.postman_collection.json` into Postman to test all endpoints immediately.

---

## Validation Rules

| Field | Rule |
|-------|------|
| `name` | Must not be blank |
| `type` | One of: `ROOM`, `LECTURE_HALL`, `LAB`, `MEETING_ROOM`, `EQUIPMENT` |
| `capacity` | Must be a positive number |
| `location` | Must not be blank |
| `status` | Must be one of: `ACTIVE`, `OUT_OF_SERVICE` |
| `availableFrom` | Must be in `HH:mm` format |
| `availableTo` | Must be in `HH:mm` format |
