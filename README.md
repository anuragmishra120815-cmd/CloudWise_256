

# CloudWise – Cloud Service Model and Cost Advisor

**Name:** Anurag Mishra  
**University Roll Number:** 2500320100256  
**Section:** CSE 15  
**Course:** Fundamental Cloud Computing (25VA302)  
**Problem Chosen:** Problem 2 – CloudWise

**Project Summary:** CloudWise recommends cloud models, compares costs, and simulates workload elasticity for startups.

---

## 1. System Parameters

The following parameters are based on the ABES Cloud Hackathon Problem 2 requirements.

| Parameter | Value |
|---|---:|
| Target utilization | 70% |
| Minimum instances | 1 |
| Scale-up delay | 1 hour |
| Monthly billing hours | 720 |
| IaaS Small | ₹4/hour, 100 req/s |
| IaaS Medium | ₹8/hour, 200 req/s |
| IaaS Large | ₹16/hour, 400 req/s |
| Reserved IaaS discount | 40% |
| PaaS | ₹6/hour, 150 req/s |
| SaaS | ₹150/user/month |
| Storage | ₹2/GB/month |
| Data transfer | ₹5/GB |
| On-premise server | ₹2,40,000 over 36 months |
| On-premise maintenance | ₹3,000/month |

**Configuration file:** `app/config/cloudConfig.js`

---

## 2. Technical Architecture

![CloudWise Architecture](docs/cloudwise_architecture.png)

### Frontend
- Technology: Next.js and React.js.
- Service model: PaaS.
- Hosting: Vercel.
- Provides workload input, recommendations, cost comparison, elasticity visualization and saved scenarios.

### Backend
- Technology: Next.js API Route Handlers.
- Service model: PaaS.
- Hosting: Vercel.
- Handles recommendation calculations, cost estimation and scenario operations.

### Database
- Technology: Neon PostgreSQL.
- Service model: PaaS (managed database).
- Stores workload information, recommendations, cost results and elasticity results.

### Storage
- Scenario information is stored in Neon PostgreSQL using JSONB fields.
- No separate file-storage service is currently used.

### Architecture Design
The application uses a stateless frontend and backend. Persistent scenario information is stored in the external database.

---

## 3. Proof of Zero Cost

Free-tier services used/planned:

- Vercel: Free hosting tier.
- Neon: Free PostgreSQL database tier.

**Cost declaration:** No paid cloud infrastructure is intentionally used. No card was entered and no paid plan was started. [Confirm this statement before submission.]

The project is designed to operate using free-tier services without paid cloud infrastructure.

---

## 4. Scaling to 800 Users

If 800 students access CloudWise simultaneously, the following challenges may occur:

1. Increased frontend requests and serverless function invocations.
2. Increased database connections and query load.
3. Slower response times during simultaneous scenario calculations.
4. Database connection limits may become a bottleneck.

### Scaling Approach

- Use serverless deployment to handle variable incoming requests.
- Use stateless API routes so multiple instances can process requests.
- Use database connection pooling to manage database connections.
- Optimize SQL queries and avoid unnecessary database operations.
- Scale hosting and database resources when usage exceeds free-tier capacity.

The PaaS elasticity simulation demonstrates how application instances can scale according to changing traffic, subject to the configured one-hour scale-up delay.

---

## 5. Setup and API Documentation

### Requirements

- Node.js
- npm
- Neon PostgreSQL account

### Installation

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd cloudwise
npm install
```

Create a `.env.local` file in the root directory:

```env
DATABASE_URL=YOUR_NEON_DATABASE_CONNECTION_STRING
```

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Environment Variables

| Variable | Purpose |
|---|---|
| DATABASE_URL | Neon PostgreSQL connection string |

Never commit `.env.local` or database credentials to GitHub.

### Database Table

The application uses a `scenarios` table containing:

- `id`
- `workload`
- `recommendation`
- `costs`
- `elasticity`
- `created_at`

### API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | Backend health status |
| GET | `/api/health` | API health status |
| POST | `/api/estimate` | Calculate cloud cost estimates |
| GET | `/api/scenarios` | Retrieve saved scenarios |
| POST | `/api/scenarios` | Save a new scenario |

### POST /api/estimate

Example request:

```json
{
  "users": 100,
  "storage": 50,
  "dataOut": 100,
  "traffic": [
    10, 20, 30, 40, 50, 60,
    70, 80, 90, 100, 110, 120,
    110, 100, 90, 80, 70, 60,
    50, 40, 30, 20, 10, 5
  ]
}
```

Example response structure:

```json
{
  "success": true,
  "workload": {},
  "costs": []
}
```

The API returns a cost breakdown for all five cloud models.

---

## 6. Important Links

- **Live Demo:** [Add deployed frontend URL]
- **Backend Health:** [Add deployed /health URL]
- **GitHub Repository:** [Add public GitHub repository URL]
- **Demo Video:** [Add unlisted YouTube or Google Drive link]
- **Architecture Diagram:** `docs/cloudwise_architecture.png`

---

## 7. Declaration

I declare that CloudWise is my own individual work, developed during the 48-hour hackathon. I understand the implementation and can explain the project functionality and code.

**AI Tools Used:** ChatGPT was used for coding assistance, debugging guidance, documentation preparation and understanding technical concepts. All implementation details will be reviewed and explained by me.

