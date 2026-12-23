# IKIGAI ATLAS: technical stack and architecture overview

Snapshot after Phase 0 (plans) and Phase 1 (foundations), 2026-11-12; backend section updated 2026-11-27. Frontend
and infrastructure versions and licences are in [DEPENDENCY-LICENSE-MATRIX.md](DEPENDENCY-LICENSE-MATRIX.md); backend
versions are owned by the backend repository (see [Backend](#backend-atlas-microservices)). The C4-style context and
delivery views are in [CONTEXT.md](CONTEXT.md).

**Status legend:** **In place** = built and verified in Phase 1. **Accepted** = owner decision recorded, not built
yet. **Proposed** = ADR written, waiting for the owner. **Planned** = later phase (see
[IMPLEMENTATION-ROADMAP.md](../plan/IMPLEMENTATION-ROADMAP.md)). **Open** = decision not made yet.

## Architecture graphic (target runtime on Azure)

The production path follows the arrows: clients → Azure edge → Kubernetes pods → managed PostgreSQL. The GitHub
delivery chain and the identity provider are shown at the bottom. A PNG export is in
[tech-stack.png](tech-stack.png); regenerate it when the Mermaid source changes.

```mermaid
flowchart TB
  subgraph clients["① Clients"]
    direction LR
    web["Web browser<br/>Angular 22 SPA · Material 22<br/><i>In place</i>"]
    mobile["iOS and Android apps<br/>same SPA in Capacitor 8<br/><i>Planned, Phase 10</i>"]
  end

  idp["Microsoft Entra External ID<br/>OIDC · free up to 50,000 MAU · public sign-up<br/><i>Accepted, Phase 9</i><br/>Keycloak optional for local dev"]

  subgraph azure["② Microsoft Azure · free account → pay-as-you-go · Germany West Central (proposed)"]
    dns["Azure DNS<br/>public zone (domain <i>Open</i>)<br/>private zone for PostgreSQL"]
    mon["Azure Monitor · Cost Management<br/>metric alerts · budgets<br/>Defender CSPM (free)"]
    subgraph k8s["③ Kubernetes: k3s, one Azure VM per stage · test B2ls_v2 (rg-atlas-test) · prod B2as_v2 (rg-atlas)"]
      ingress["Traefik Ingress (bundled with k3s)<br/>TLS termination · path routing<br/>acts as the API gateway"]
      certm["cert-manager<br/>Let's Encrypt certificates"]
      subgraph ns["Namespace atlas-test (test cluster) / atlas-prod (prod cluster)<br/>PSA restricted · NetworkPolicies · non-root · read-only rootfs"]
        fe["atlas-frontend pod<br/>nginx 1.30 unprivileged<br/>static SPA · CSP headers"]
        be["atlas-backend pod<br/>Java 25 · Spring Boot 4<br/>Spring Modulith modular monolith<br/>REST /api/v1 · Problem Details"]
      end
      eso["External Secrets Operator"]
      argo["Argo CD 3.6<br/>GitOps controller"]
    end
    pg[("④ Azure Database for PostgreSQL<br/>Flexible Server · PostgreSQL 18<br/>one server per stage · test B1ms, prod B2s<br/>private access · PITR backups")]
    kv["Azure Key Vault<br/>one per stage"]
  end

  subgraph github["⑤ GitHub: source, CI/CD, registry"]
    direction LR
    code["atlas · atlas-microservices<br/>source repositories"]
    gha["GitHub Actions<br/>lint · test · build · scan"]
    ghcr[("GHCR<br/>atlas-frontend · atlas-backend<br/>images")]
    infra["atlas-infra repository<br/>Kustomize bases + overlays"]
  end

  web -- "HTTPS · session cookie (BFF)" --> ingress
  mobile -- "HTTPS · Bearer JWT" --> ingress
  dns -. "resolves host" .-> ingress
  certm -. "TLS certificate<br/>DNS-01 via Azure DNS" .-> ingress
  ingress -- "/" --> fe
  ingress -- "/api" --> be
  be -- "JDBC · Flyway migrations" --> pg
  mon -. "metrics · alerts" .-> pg

  mobile -. "Auth Code + PKCE<br/>system browser" .-> idp
  be -. "OIDC client for web (BFF)<br/>JWT validation via JWKS" .-> idp

  kv -- "DB password<br/>OIDC client secret" --> eso
  eso -- "Kubernetes Secrets" --> be

  code --> gha
  gha -- "push image" --> ghcr
  gha -- "digest bump PR" --> infra
  argo -- "pulls desired state" --> infra
  argo -- "syncs" --> ns
  ghcr -. "image pull by digest" .-> ns
```

### Local development stack (In place)

```mermaid
flowchart LR
  browser["Developer browser"]
  subgraph compose["Docker Compose · atlas-infra/local"]
    edge["edge proxy<br/>nginx 1.30 · :8000"]
    fe["atlas-frontend<br/>nginx · :8080"]
    be["atlas-backend<br/>Spring Boot · :8080"]
    db[("PostgreSQL 18.6-alpine<br/>host port ATLAS_DB_PORT")]
  end
  ngserve["ng serve · :4200<br/>proxy.conf.json: /api → :8080"]

  browser -- ":8000" --> edge
  edge -- "/" --> fe
  edge -- "/api · /actuator/health" --> be
  be --> db
  browser -. "frontend-only work" .-> ngserve
  ngserve -. "/api" .-> be
```

## Frontend: `atlas`

| Area               | Technology                                                                                      | Version              | Status                                             |
| ------------------ | ----------------------------------------------------------------------------------------------- | -------------------- | -------------------------------------------------- |
| Framework          | Angular: standalone components, signals, zoneless change detection, OnPush                      | 22.2                 | In place                                           |
| Language           | TypeScript · RxJS                                                                               | 6.0 · 7.8            | In place                                           |
| UI components      | Angular Material + CDK, Material 3 theme mapped to Atlas design tokens                          | 22.2                 | In place                                           |
| Icons and fonts    | Tabler Icons · Inter Variable and Manrope Variable (Fontsource, self-hosted)                    | 3.51 · 5.3           | In place                                           |
| Design tokens      | JSON tokens → Node generator → CSS custom properties, SCSS and TS; WCAG contrast gate           | n/a                  | In place                                           |
| Styling            | SCSS (Sass via `@angular/build`), stylelint                                                     | stylelint 18         | In place                                           |
| Build              | Angular CLI, `@angular/build` (esbuild, Vite dev server)                                        | 22.2                 | In place                                           |
| Unit tests         | Vitest + jsdom                                                                                  | 5 · 30               | In place                                           |
| E2E and a11y tests | Playwright + axe-core                                                                           | 1.65 · 4.14          | In place                                           |
| Lint and format    | ESLint + angular-eslint + typescript-eslint · Prettier                                          | 10 · 22.6 · 8.71 · 3 | In place                                           |
| Brand assets       | sharp (raster exports) and an asset validation script                                           | 0.35                 | In place                                           |
| Container          | Build `node:26-alpine` → runtime `nginxinc/nginx-unprivileged:1.30-alpine` (port 8080, UID 101) | 1.30                 | In place                                           |
| Mobile shell       | Capacitor for iOS and Android (`appId` `dev.myatlas.app`)                                       | 8.6                  | Core installed; native projects Planned (Phase 10) |
| API client         | Types generated from the backend OpenAPI document                                               | n/a                  | Planned (Phase 3 spike, D3)                        |
| Visualisation      | ECharts 6 + ngx-echarts, FullCalendar 7 Standard, vis-timeline (spike), d3 only if needed       | n/a                  | Planned (Phase 5)                                  |
| CI                 | GitHub Actions `frontend-ci.yml` and `frontend-container.yml`, Dependabot                       | n/a                  | In place (first GitHub run open)                   |

## Backend: `atlas-microservices`

The backend repository owns its stack, versions, plan and status; this file only records the system-level shape.
For details, see the backend [README](https://github.com/hsnrzv/atlas-microservices#readme),
[PLAN-BACKEND §6](https://github.com/hsnrzv/atlas-microservices/blob/main/docs/plan/PLAN-BACKEND.md) (stack and
dependency policy) and
[THIRD-PARTY-NOTICES](https://github.com/hsnrzv/atlas-microservices/blob/main/THIRD-PARTY-NOTICES.md) (exact
versions and licences).

| Area         | System-level choice                                                                                  | Status                                     |
| ------------ | ---------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| Runtime      | Java 25 LTS (Eclipse Temurin), Spring Boot 4                                                         | In place                                   |
| Architecture | One deployable modular monolith (Spring Modulith); no microservices, brokers or per-module databases | In place; domain modules Planned (Phase 3) |
| API          | REST `/api/v1`, Problem Details (RFC 9457), code-first OpenAPI; contract in backend API-CONTRACT     | Scaffold in place; endpoints Planned       |
| Persistence  | PostgreSQL 18, one `atlas` schema owned by Flyway                                                    | In place                                   |
| Security     | Provider-neutral OIDC: JWT resource server, BFF session for web                                      | Planned (Phases 3 and 9)                   |
| Container    | `ghcr.io/hsnrzv/atlas-backend`, non-root, port 8080, health under `/actuator/health`                 | Image in place; publishing Phase 2         |

## Infrastructure and delivery: `atlas-infra`

| Area                | Technology                                                                                                                                                                                        | Version         | Status                               |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- | ------------------------------------ |
| Manifests           | Kubernetes YAML, Kustomize bases (backend, frontend, ingress, namespace baseline) and test/prod overlays (ADR-0010)                                                                               | kubectl 1.37    | In place                             |
| Security baseline   | Pod Security Admission `restricted`, default-deny NetworkPolicies, non-root, read-only rootfs, prod PDBs, image digests                                                                           | n/a             | In place                             |
| GitOps              | Argo CD per cluster, one AppProject + Application per stage (test auto-sync; prod manual sync; ADR-0011)                                                                                          | 3.6.1           | Manifests in place; cluster Proposed |
| Validation          | kubeconform, yamllint, shellcheck, `scripts/validate.sh`, `manifests-ci.yml`                                                                                                                      | kubeconform 0.8 | In place                             |
| Local stack         | Docker Compose: PostgreSQL 18.6-alpine, backend, frontend, nginx 1.30 edge proxy                                                                                                                  | n/a             | In place                             |
| Registry            | GHCR `ghcr.io/hsnrzv/atlas-{frontend,backend}`; build once, promote the digest through bump PRs (GitHub App)                                                                                      | n/a             | Planned (Phase 2)                    |
| Cloud               | Microsoft Azure: free account, upgraded to pay-as-you-go within 30 days; budgets and alerts. Region Germany West Central                                                                          | n/a             | Accepted (ADR-0009); region Proposed |
| Compute             | k3s, one Azure VM per stage (ADR-0011): test Standard_B2ls_v2 (4 GiB), prod Standard_B2as_v2 (8 GiB)                                                                                              | k3s 1.37.2      | Accepted (ADR-0003)                  |
| Ingress and gateway | Traefik bundled with k3s: TLS, `/api` → backend, `/` → frontend. No separate API gateway product                                                                                                  | k3s-bundled     | Proposed                             |
| TLS and DNS         | cert-manager + Let's Encrypt, DNS-01 challenge via an Azure DNS public zone; Azure Private DNS zone for PostgreSQL                                                                                | n/a             | Accepted (ADR-0009); domain Open     |
| Database            | Azure Database for PostgreSQL Flexible Server, one per stage (ADR-0011): test B1ms (`atlas_test`), prod B2s (`atlas_prod`); private access, point-in-time restore                                 | PostgreSQL 18   | Accepted (ADR-0004)                  |
| Secrets             | Azure Key Vault + External Secrets Operator                                                                                                                                                       | n/a             | Proposed (ADR-0005)                  |
| Identity provider   | Microsoft Entra External ID (external tenant, self-service sign-up on hosted Atlas-branded pages since 2026-12-23); code stays provider-neutral OIDC; Keycloak optional for local full-stack work | n/a             | Accepted; Planned (Phase 9)          |
| Observability       | JSON logs to stdout, metrics-server, Argo CD health, Azure Monitor metric alerts, budget alerts; Log Analytics only within the 5 GB free quota; Prometheus deferred                               | n/a             | Proposed                             |
| Mobile release      | GitHub Actions macOS runner → TestFlight / App Store Connect; Android validation workflow                                                                                                         | n/a             | Planned (Phase 10)                   |

## Azure services (final MVP list)

Owner decision of 2026-11-12, based on the Azure free-service lists. The source of truth, with quotas, unit prices and
guardrails, is `atlas-infra` ADR-0009 (`docs/adr/0009-azure-services-and-free-tier.md`).

**Used from the free lists** (12 months = free for the first year only):

| Service                                         | Used for                                                       | Free quota                         |
| ----------------------------------------------- | -------------------------------------------------------------- | ---------------------------------- |
| PostgreSQL Flexible Server (12 months)          | the test server (`atlas_test`; ADR-0011); prod B2s is paid     | 750 h B1ms, 32 GB storage + backup |
| Managed Disks (12 months)                       | P6 OS disks of the test and prod VMs                           | 2 × P6                             |
| Key Vault (12 months)                           | secrets through External Secrets Operator                      | 10,000 operations                  |
| Blob Storage (12 months)                        | weekly prod `pg_dump` (Phase 9)                                | 5 GB Hot LRS                       |
| Bandwidth                                       | outbound traffic                                               | 100 GB + 15 GB (year 1) per month  |
| Virtual Network                                 | VNet, NSG, delegated PostgreSQL subnet                         | always free                        |
| Microsoft Entra ID                              | owner account, VM managed identity, GitHub OIDC federation     | always free                        |
| Cost Management                                 | budgets, anomaly alerts                                        | always free                        |
| Azure Monitor                                   | platform metrics, metric alerts, optional Log Analytics capped | 5 GB Log Analytics per month       |
| Defender for Cloud, Advisor, Policy, Update mgr | posture recommendations, tag/region policies, OS patches       | always free (CSPM tier)            |

**Needed but not in the free lists:**

| Item                                     | Phase    | EUR (excl. VAT)                               |
| ---------------------------------------- | -------- | --------------------------------------------- |
| Test VM Standard_B2ls_v2 (k3s node)      | 3        | 31.97 / month                                 |
| Prod VM Standard_B2as_v2 (k3s node)      | 9        | 56.65 / month                                 |
| Static public IPv4 (one per stage)       | 3, 9     | 3.29 / month each                             |
| Azure DNS public zone + Private DNS zone | 3, 9     | 0.90 / month per stage + queries              |
| Prod PostgreSQL B2s                      | 9        | 56.13 / month                                 |
| Test PostgreSQL B1ms after month 12      | 13+      | 17.00 / month (free in year 1)                |
| Microsoft Entra External ID              | 4–9      | 0 up to 50,000 MAU                            |
| Domain name (external registrar)         | before 9 | ≈ 10–15 / year, to verify                     |
| Let's Encrypt certificates               | 3        | free                                          |
| GitHub (repos, Actions, GHCR)            | now      | GHCR currently free; Actions minutes per plan |
| Uptime check of prod `/healthz`          | 9        | App Insights test (per run) or free external  |
| Apple Developer Program, Google Play     | 10       | ≈ 99 USD / year, ≈ 25 USD once, to verify     |
| LLM provider                             | 11       | decided in Phase 11                           |

**Not used:** AKS (≈ 313 €/month minimum node pool), Container Apps, Static Web Apps and App Service (no Argo CD
path), the free 1 GiB VMs (too small for k3s), Load Balancer, API Management (Traefik is the gateway), Container
Registry (GHCR), Azure AD B2C (closed to new customers), other databases, messaging, AI and DevOps services.

**Expected monthly cost** (EUR, excl. VAT, ADR-0011; test and prod are separate Azure environments): test ≈ 36 in
year 1 and ≈ 64 after it; prod (from Phase 9) ≈ 117 and ≈ 127. One budget per resource group: test 40 €, prod 140 €,
raised to 72 € and 155 € when the free year ends.

## Runtime contract

| Item     | Value                                                                                                              |
| -------- | ------------------------------------------------------------------------------------------------------------------ |
| Ports    | backend 8080 · frontend container 8080 · PostgreSQL 5432 · `ng serve` 4200 · local edge proxy 8000                 |
| Routing  | Same origin for web: `/api` → backend, `/` → frontend, so no CORS. Native apps need CORS or the native HTTP plugin |
| Env vars | `SPRING_PROFILES_ACTIVE`, `SPRING_DATASOURCE_*`; from Phase 3 `SPRING_SECURITY_OAUTH2_RESOURCESERVER_JWT_*`        |
| Images   | `ghcr.io/hsnrzv/atlas-frontend`, `ghcr.io/hsnrzv/atlas-backend`, deployed by digest                                |
