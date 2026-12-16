export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shinshi-growth" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shinshi-growth-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shinshigrowthactor" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShinshiGrowth" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shinshi Growth Actor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Growth-loop-as-a-service ontology governing the itonami-to-club-shinshi revenue pilot lifecycle, from tenant onboarding through experiment ranking, content publication, and governor directive enforcem" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "shinshiGrowthActorToRepositoryAnchor",
    "fromObject": "GrowthTenant",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "shinshiGrowthActorToCanonicalParent",
    "fromObject": "GrowthTenant",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/shinshi-growth-actor-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GrowthTenant": "entityId",
  "RevenueExperiment": "entityId",
  "RevenuePilotRun": "entityId",
  "ContentPublication": "entityId",
  "GovernorDirective": "entityId",
  "GrowthMetric": "entityId"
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
  "execute-revenue-pilot": {
    "objectType": "RevenuePilotRun",
    "primaryKey": "entityId"
  },
  "publish-content-draft": {
    "objectType": "ContentPublication",
    "primaryKey": "entityId"
  },
  "issue-governor-directive": {
    "objectType": "GovernorDirective",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
