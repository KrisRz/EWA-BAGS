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

## 🔗 Git & GitHub

- 📌 **Repo:** [github.com/wieczor26/EWA-BAGS](https://github.com/wieczor26/EWA-BAGS)
- 📖 **Setup & push:** see [docs/GIT_GITHUB.md](docs/GIT_GITHUB.md) (remote, push, optional second remote).

---

## 📄 License

ISC
