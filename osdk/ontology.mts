import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-shinshi-growth under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRevenueExperiment = defineObject({
  apiName: "RevenueExperiment",
  displayName: "Revenue Experiment",
  pluralDisplayName: "Revenue Experiments",
  description: "A growth experiment targeting revenue uplift for a club-shinshi tenant, managed through the experiment ranking pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    experimentName: str(),
    hypothesis: str(),
    status: str(),
    priorityScore: dbl(),
    isArchived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGrowthTenant = defineObject({
  apiName: "GrowthTenant",
  displayName: "Growth Tenant",
  pluralDisplayName: "Growth Tenants",
  description: "A club-shinshi tenant onboarded onto the itonami growth-loop-as-a-service platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tenantName: str(),
    onboardingStatus: str(),
    monthlyRevenueTarget: dbl(),
    isActive: bool(),
    onboardedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContentPublication = defineObject({
  apiName: "ContentPublication",
  displayName: "Content Publication",
  pluralDisplayName: "Content Publications",
  description: "A piece of marketing content drafted by the growth-LLM and published via the publisher pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    channel: str(),
    draftQualityScore: dbl(),
    publishedAt: ts(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGrowthMetric = defineObject({
  apiName: "GrowthMetric",
  displayName: "Growth Metric",
  pluralDisplayName: "Growth Metrics",
  description: "A measured metric tracked by metrics.kotoba for evaluating experiment and tenant performance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    metricName: str(),
    metricValue: dbl(),
    baselineValue: dbl(),
    measuredAt: ts(),
    isAboveBaseline: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDirective = defineObject({
  apiName: "GovernorDirective",
  displayName: "Governor Directive",
  pluralDisplayName: "Governor Directives",
  description: "A directive issued by the MarketingGovernor (governor.kotoba) to constrain or guide growth-LLM behavior.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    directiveType: str(),
    rationale: str(),
    severity: str(),
    issuedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRevenuePilotRun = defineObject({
  apiName: "RevenuePilotRun",
  displayName: "Revenue Pilot Run",
  pluralDisplayName: "Revenue Pilot Runs",
  description: "A scheduled pilot execution of the revenue agent pipeline (revenue_pilot.kotoba) for a specific tenant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runLabel: str(),
    tickCount: int(),
    totalRevenueDelta: dbl(),
    startedAt: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTenantExperiments = defineLink({
  apiName: "tenantExperiments",
  one: {
    object: objGrowthTenant,
    metadata: {
      apiName: "experiments",
      displayName: "experiments",
      pluralDisplayName: "experiments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRevenueExperiment,
    metadata: {
      apiName: "tenant",
      displayName: "tenant",
      pluralDisplayName: "tenant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExperimentPublications = defineLink({
  apiName: "experimentPublications",
  one: {
    object: objRevenueExperiment,
    metadata: {
      apiName: "publications",
      displayName: "publications",
      pluralDisplayName: "publications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContentPublication,
    metadata: {
      apiName: "experiment",
      displayName: "experiment",
      pluralDisplayName: "experiment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTenantMetrics = defineLink({
  apiName: "tenantMetrics",
  one: {
    object: objGrowthTenant,
    metadata: {
      apiName: "metrics",
      displayName: "metrics",
      pluralDisplayName: "metrics",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGrowthMetric,
    metadata: {
      apiName: "tenant",
      displayName: "tenant",
      pluralDisplayName: "tenant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTenantPilotRuns = defineLink({
  apiName: "tenantPilotRuns",
  one: {
    object: objGrowthTenant,
    metadata: {
      apiName: "pilotRuns",
      displayName: "pilotRuns",
      pluralDisplayName: "pilotRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRevenuePilotRun,
    metadata: {
      apiName: "tenant",
      displayName: "tenant",
      pluralDisplayName: "tenant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDirectiveExperiments = defineLink({
  apiName: "directiveExperiments",
  one: {
    object: objGovernorDirective,
    metadata: {
      apiName: "experiments",
      displayName: "experiments",
      pluralDisplayName: "experiments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRevenueExperiment,
    metadata: {
      apiName: "directive",
      displayName: "directive",
      pluralDisplayName: "directive",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionOnboardGrowthTenant = defineCreateObjectAction({
  objectType: objGrowthTenant,
  apiName: "onboard-growth-tenant",
  displayName: "Onboard Growth Tenant",
  description: "Initiates the tenant_onboarding pipeline for a new club-shinshi tenant, setting up initial configuration and revenue targets.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tenantName: reqStr(),
    onboardingStatus: reqStr(),
    monthlyRevenueTarget: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRankExperimentCandidates = defineCreateObjectAction({
  objectType: objRevenueExperiment,
  apiName: "rank-experiment-candidates",
  displayName: "Rank Experiment Candidates",
  description: "Invokes experiment_ranking.kotoba to score and prioritize pending experiments based on expected revenue impact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    experimentName: reqStr(),
    hypothesis: reqStr(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishContentDraft = defineCreateObjectAction({
  objectType: objContentPublication,
  apiName: "publish-content-draft",
  displayName: "Publish Content Draft",
  description: "Triggers the publisher pipeline to distribute a growth-LLM-drafted content piece to the designated channel.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    channel: reqStr(),
    draftQualityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteRevenuePilot = defineCreateObjectAction({
  objectType: objRevenuePilotRun,
  apiName: "execute-revenue-pilot",
  displayName: "Execute Revenue Pilot",
  description: "Launches a new revenue agent pilot run for a tenant using the revenue_pilot.kotoba simulation loop.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runLabel: reqStr(),
    tickCount: reqInt(),
    totalRevenueDelta: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernorDirective = defineCreateObjectAction({
  objectType: objGovernorDirective,
  apiName: "issue-governor-directive",
  displayName: "Issue Governor Directive",
  description: "Creates a new directive from the MarketingGovernor to constrain growth-LLM behavior or escalate a concern.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    directiveType: reqStr(),
    rationale: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
