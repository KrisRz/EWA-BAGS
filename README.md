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

## 🚀 Enterprise CI/CD Pipeline and deploy

CI/CD is powered by **GitHub Actions** and runs on every push and pull request to `main` and `develop`.

| Stage | What runs |
|-------|-----------|
| 🔍 **Lint & typecheck** | `pnpm codegen` → `pnpm lint` → `pnpm typecheck` |
| 🧪 **Test** | `pnpm test` (unit tests) |
| 📦 **Build** | `pnpm build` (frontend production build) |

- **Triggers:** push to `main` / `develop`, and any pull request targeting these branches.
- **Runtime:** Ubuntu, Node 22, pnpm 10 with lockfile cache.
- **Status:** The [CI badge](https://github.com/wieczor26/EWA-BAGS/actions/workflows/ci.yml) at the top of this README shows the latest run.

**Deploy (manual or via your own workflow):**

| Environment | Command | Notes |
|-------------|---------|--------|
| 🟢 **Dev / staging** | `pnpm sst deploy` or `pnpm sst deploy --stage staging` | Deploys infra + app to AWS (SST/Pulumi). |
| 🟢 **Production** | `pnpm sst deploy --stage prod` | Use a dedicated stage and secrets. |
| 📜 **IaC (Terraform)** | Per architecture: Terraform manages API Gateway, Lambda, DynamoDB, SES, SNS, Route53. | Run from your Terraform workflow (e.g. `terraform apply`) for full control. |

- **First deploy:** ~5–10 min (creates all resources). Later deploys: ~2–5 min when only app or config changes.
- **Recommendation:** Run CI on every PR; gate merges on passing lint, typecheck, test, and build. Trigger deploy from `main` (or a release workflow) after merge.

---

## 🏗️ Architecture Overview

High-level architecture: frontend (Astro + React), chatbot widget, Webiny CMS, API Gateway, Lambda, DynamoDB, SES/SNS, CloudFront/S3, Route53, and Terraform IaC.

```mermaid
graph TB
    A[Frontend - Astro + React] --> B[Chatbot Widget]
    A --> L[Webiny GraphQL API]
    B --> C[API Gateway]
    C --> D[Lambda Functions]
    D --> E[DynamoDB]
    D --> F[SES - Email]
    D --> G[SNS - SMS]
    
    L --> M[Webiny Admin Panel]
    M --> N[Brenda - Content Editor]
    
    H[CloudFront CDN] --> A
    I[S3 Static Hosting] --> H
    J[Route53 DNS] --> H
    J --> O[cms.domain.com - CMS Access]
    J --> P[api.domain.com - GraphQL API]
    
    K[Terraform IaC] --> C
    K --> D
    K --> E
    K --> F
    K --> G
    K --> J
```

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
