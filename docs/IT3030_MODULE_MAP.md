# IT3030 PAF Assignment 2026 — Module implementation map

This file links **assignment minimum requirements** to **code locations**. Update the “Owner” column for your group’s contribution sheet.

| Module | Assignment requirement (summary) | Status in this repo | Primary packages / paths |
|--------|-----------------------------------|----------------------|----------------------------|
| **A** | Facilities & assets catalogue; metadata; search/filter | **Implemented** | `com.smartcampus.catalogue.*`, `client/src/features/catalogue/` |
| **B** | Booking workflow; conflict detection; admin approve/reject | **Implemented (baseline)** | `com.smartcampus.modules.booking.*` |
| **C** | Incident tickets; attachments; technician; comments | **Implemented (baseline)** | `com.smartcampus.modules.ticketing.*` |
| **D** | In-app notifications | **Implemented (baseline)** | `com.smartcampus.modules.notification.*` |
| **E** | OAuth2; USER/ADMIN roles; secured endpoints + UI routes | **Implemented (baseline role model)** | `com.smartcampus.modules.identity.*` |

## Module A — HTTP surface (member contribution / viva)

| Method | Path | Handler |
|--------|------|---------|
| `POST` | `/api/resources` | `ResourceController#createResource` |
| `GET` | `/api/resources` | `ResourceController#getAllResources` |
| `GET` | `/api/resources/{id}` | `ResourceController#getResourceById` |
| `PUT` | `/api/resources/{id}` | `ResourceController#updateResource` |
| `DELETE` | `/api/resources/{id}` | `ResourceController#deleteResource` |
| `GET` | `/api/resources/search` | `ResourceController#searchResources` |

`ResourceType` values: `ROOM`, `LECTURE_HALL`, `LAB`, `MEETING_ROOM`, `EQUIPMENT` (aligned with lecture halls, labs, meeting rooms, equipment).

## Non-functional (partially addressed)

- **Validation:** Jakarta Validation on `ResourceRequestDto`; global handler for 400/404/500.
- **Persistence:** MongoDB (not in-memory).
- **CI:** `.github/workflows/ci.yml` (Mongo service for tests).
- **Security / OAuth / RBAC:** baseline role management API exists in Module E; full OAuth2 login and route security still pending for final hardening.

## Report / viva

Copy this table into your PDF report and annotate **which team member** owns each module and which commits implement Module B–E as you add them.
