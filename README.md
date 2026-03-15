<div align="center">

# 🧳 EWA BAGS

**Full‑stack e‑commerce · SvelteKit · AWS AppSync · DynamoDB**

[![CI](https://github.com/wieczor26/EWA-BAGS/actions/workflows/ci.yml/badge.svg)](https://github.com/wieczor26/EWA-BAGS/actions/workflows/ci.yml)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
[![Node](https://img.shields.io/badge/Node-24-green?logo=node.js)](https://nodejs.org/)
[![pnpm](https://img.shields.io/badge/pnpm-10-orange?logo=pnpm)](https://pnpm.io/)
[![SST](https://img.shields.io/badge/SST-3-purple)](https://sst.dev/)

</div>

---

## ✨ What’s inside

| Layer | Stack |
|-------|--------|
| 🎨 **Frontend** | SvelteKit 2 · TypeScript · Tailwind CSS |
| 🔌 **API** | AWS AppSync (GraphQL) · JS resolvers |
| 🗄️ **Database** | DynamoDB (single-table) |
| 🔐 **Auth** | AWS Cognito User Pools |
| ☁️ **Infra** | SST v3 (Ion) · Pulumi |
| 📦 **Monorepo** | Nx · pnpm workspaces |

- ✅ 🔐 Auth (signup, login, email verification)
- ✅ 🏠 Landing + protected dashboard
- ✅ 📐 Type-safe GraphQL + codegen
- ✅ 📱 Responsive UI

---

## 🚀 Quick start

```bash
git clone https://github.com/wieczor26/EWA-BAGS.git
cd EWA-BAGS
pnpm install
pnpm dev
```

**📋 Requirements:** Node 24, pnpm, AWS CLI configured.

---

## 📜 Scripts

| Command | Description |
|--------|-------------|
| 🟢 `pnpm dev` | Start SST dev (infra + app, hot reload) |
| 📦 `pnpm build` | Build web app |
| ☁️ `pnpm sst deploy` | Deploy to AWS |
| 🚀 `pnpm push "✨ feat: message"` | Stage, commit (emoji), push to GitHub |
| 🔍 `pnpm lint` / `pnpm format` | Lint & format (Biome) |
| 📐 `pnpm codegen` | Regenerate GraphQL types |
| 🧪 `pnpm test` | Run tests |

---

## 📁 Project structure

```
├── 📂 apps/web/          # SvelteKit frontend
├── 📂 packages/
│   ├── core/             # Shared types & utils
│   ├── graphql/          # Schema + generated types
│   └── functions/        # Lambda (e.g. auth)
├── 📂 infra/             # SST / Pulumi (DynamoDB, Cognito, AppSync, resolvers)
├── 📂 docs/              # Docs (e.g. Git & GitHub)
└── sst.config.ts
```

---

## 🏗️ Architecture Overview

EWA BAGS runs as a **serverless full-stack** app: SvelteKit in the browser and on the edge, AWS AppSync (GraphQL) as the API, Cognito for identity, and DynamoDB for data. Everything is defined as code with SST and deployed to AWS without managing servers.

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Browser   │────▶│  CloudFront │────▶│  SvelteKit  │
│  (SPA/SSR)  │     │   + S3      │     │   (hosted)  │
└──────┬──────┘     └─────────────┘     └──────┬──────┘
       │                                        │
       │ Auth (OIDC)                    GraphQL │
       ▼                                        ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Cognito   │     │  AppSync    │────▶│  DynamoDB   │
│ (User Pool) │     │  (GraphQL)  │     │ (single tbl)│
└─────────────┘     └─────────────┘     └─────────────┘
```

---

## 🔐 OIDC Authentication Flow

Login uses **OpenID Connect (OIDC)** with AWS Cognito as the Identity Provider. The frontend never handles passwords directly; it redirects to Cognito and receives tokens (ID, Access, Refresh) used for API calls.

```mermaid
sequenceDiagram
    participant User
    participant App as SvelteKit App
    participant Cognito as Cognito (OIDC IdP)
    participant API as AppSync API

    User->>App: Visit /login or protected route
    App->>Cognito: Redirect to /oauth2/authorize
    Cognito->>User: Show login/signup UI
    User->>Cognito: Credentials
    Cognito->>App: Redirect with auth code
    App->>Cognito: Exchange code for tokens
    Cognito->>App: ID token, Access token, Refresh token
    App->>App: Store tokens (memory / secure storage)
    User->>App: Request protected resource
    App->>API: GraphQL + Authorization: Bearer &lt;Access token&gt;
    API->>Cognito: Validate token (JWT)
    API->>App: Data
    App->>User: Render content
```

| Step | Description |
|------|-------------|
| 1️⃣ | User hits login or a protected route; app redirects to Cognito Hosted UI. |
| 2️⃣ | User signs in (or signs up) on Cognito; Cognito returns an **authorization code** to the app. |
| 3️⃣ | App exchanges the code for **ID**, **Access**, and **Refresh** tokens (server-side or via Cognito SDK). |
| 4️⃣ | App stores tokens and sends the **Access token** in `Authorization` header to AppSync. |
| 5️⃣ | AppSync validates the JWT with Cognito and runs resolvers; frontend gets data. |

---

## 🛡️ OIDC Security Benefits

- **No password handling in the app** – Credentials stay in Cognito; the app only deals with tokens.
- **Short-lived tokens** – Access tokens expire; refresh tokens allow new access without re-login.
- **Standard protocol** – OIDC/OAuth2 is widely supported and auditable.
- **Scopes and claims** – Fine-grained permissions and user identity (e.g. `sub`, `email`) in the ID token.
- **Compliance** – Aligns with common security and identity best practices (e.g. OAuth2/OIDC).

---

## 🏗️ Serverless Architecture

- **No servers to manage** – Compute is Lambda (and/or edge); database is DynamoDB; API is AppSync.
- **Auto-scaling** – Traffic spikes are handled by AWS; no manual scaling.
- **Pay per use** – Costs follow requests and storage; minimal cost when idle.
- **High availability** – Built on AWS regions and multi-AZ where applicable.

---

## 💰 Cost-Effective Architecture

| Area | Approach |
|------|----------|
| ☁️ **Compute** | Lambda + AppSync – pay per request, no idle cost. |
| 🗄️ **Data** | DynamoDB – free tier covers small apps; scale as you grow. |
| 🔐 **Auth** | Cognito – free tier (e.g. 50k MAU). |
| 📡 **Traffic** | CloudFront + S3 – low cost for static + cached content. |

Typical small/medium e-commerce: **$0–50/month** until traffic grows.

---

## 📊 Deployment Metrics

- **CI/CD** – GitHub Actions runs on push/PR: lint, typecheck, test, build (see [Actions](https://github.com/wieczor26/EWA-BAGS/actions)).
- **Build status** – Badge at the top of this README reflects the latest run.
- **Deploy** – `pnpm sst deploy` deploys infra + app; duration depends on changes (often 2–5 min).

---

## 🎛️ Headless CMS with Webiny

Content for landing pages, product copy, or blog can be managed via a **headless CMS**. [Webiny](https://www.webiny.com/) is an option that runs on AWS and fits a serverless stack: manage content in an admin UI and consume it via API in SvelteKit. This keeps marketing content separate from code and allows non-devs to update copy without redeploys.

---

## ✨ Intelligent Chatbot System

Planned or optional: an **intelligent chatbot** (e.g. for support or product advice) can be added using AWS (Lex, Bedrock) or third-party APIs. The SvelteKit app would call a backend (Lambda/AppSync) that talks to the bot; responses can be streamed or returned as JSON. Design: keep tokens and PII on the backend; frontend only displays bot UI and sends sanitized input.

---

## 🔒 Security & Best Practices

- **Auth** – Use Cognito OIDC; store tokens securely; use refresh flow for long sessions.
- **API** – AppSync authorizes via Cognito JWT; resolvers assume the identity from the token.
- **Data** – Least privilege IAM for Lambda/resolvers; encrypt DynamoDB at rest (default).
- **Frontend** – No secrets in client bundle; use env vars for public config only.
- **Dependencies** – Keep lockfile and run `pnpm audit`; fix high/critical issues.
- **HTTPS** – All traffic over TLS (CloudFront + Cognito).

---

## 🔗 Git & GitHub

- 📌 **Repo:** [github.com/wieczor26/EWA-BAGS](https://github.com/wieczor26/EWA-BAGS)
- 📖 **Setup & push:** see [docs/GIT_GITHUB.md](docs/GIT_GITHUB.md) (remote, push, optional second remote).

---

## 📄 License

ISC
