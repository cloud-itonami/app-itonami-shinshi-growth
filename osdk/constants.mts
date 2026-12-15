export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shinshi-growth" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shinshi-growth-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shinshigrowthactor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShinshiGrowth" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shinshi Growth Loop Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the growth-LLM ⊣ MarketingGovernor actor that drives revenue experiments, tenant onboarding, and content publishing for club-shinshi via the itonami platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/shinshi-growth-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RevenueExperiment": "entityId",
  "GrowthTenant": "entityId",
  "ContentPublication": "entityId",
  "GrowthMetric": "entityId",
  "GovernorDirective": "entityId",
  "RevenuePilotRun": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "onboard-growth-tenant": {
    "objectType": "GrowthTenant",
    "primaryKey": "entityId"
  },
  "rank-experiment-candidates": {
    "objectType": "RevenueExperiment",
    "primaryKey": "entityId"
  },
  "publish-content-draft": {
    "objectType": "ContentPublication",
    "primaryKey": "entityId"
  },
  "execute-revenue-pilot": {
    "objectType": "RevenuePilotRun",
    "primaryKey": "entityId"
  },
  "issue-governor-directive": {
    "objectType": "GovernorDirective",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
