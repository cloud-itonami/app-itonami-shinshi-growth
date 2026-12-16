<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-shinshi-growth — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-shinshi-growth-v1`
- **Display Name**: Shinshi Growth Actor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `shinshiGrowthActorToRepositoryAnchor` -> `gov.RepositoryAnchor`, `shinshiGrowthActorToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `GrowthTenant` (PK: `entityId`) — A registered club-shinshi tenant onboarded onto the itonami growth-loop platform, representing a distinct legal entity receiving growth-LLM services.
- `RevenueExperiment` (PK: `entityId`) — A ranked growth experiment candidate scoped to a specific tenant, used to drive revenue pilot runs through controlled A/B or phased rollout.
- `RevenuePilotRun` (PK: `entityId`) — An executed revenue pilot run binding an experiment to a tenant, tracking the full lifecycle from VALIDATE_ONLY admission through VALIDATE_AND_EXECUTE.
- `ContentPublication` (PK: `entityId`) — A published content draft produced by the growth-LLM pipeline, distributed to tenants as part of the revenue growth loop.
- `GovernorDirective` (PK: `entityId`) — A directive issued by the MarketingGovernor to enforce policy, approve or reject growth operations, or adjust tenant egress posture.
- `GrowthMetric` (PK: `entityId`) — A measured growth metric captured during a revenue pilot run, used to evaluate experiment outcomes and tenant performance.
