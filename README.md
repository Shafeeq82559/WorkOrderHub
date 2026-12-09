# WorkOrderHub

Facilities work orders for our property portfolio: raise a job, get it approved, send a technician, bill it.

## Parts of the system

| Folder | What it is | Tech |
|---|---|---|
| `api/workorder-service` | Work orders, approvals, invoices, reports | Java 17, Spring Boot 3, MySQL |
| `services/parts-service` | Parts catalogue, stock, reservations | Python 3.12, FastAPI |
| `ui` | SharePoint web part | React 17, TypeScript, Redux Toolkit, PrimeReact |
| `database` | Migrations, indexes, views, seed data | MySQL 8 |
| `workflow` | Process diagrams | BPMN 2.0 |

## Running locally

```
cd api/workorder-service && mvn spring-boot:run          # http://localhost:8080 (H2 in dev profile)
cd services/parts-service && uvicorn app.main:app --port 8090
cd ui && npm install && npm start                         # http://localhost:4321
```

## Tests

```
cd api/workorder-service && mvn test
cd services/parts-service && pytest
cd ui && npm run typecheck
```
