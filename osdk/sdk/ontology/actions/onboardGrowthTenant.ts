import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace onboardGrowthTenant {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    legalEntityName: {
      displayName: 'LegalEntityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    onboardedAt: {
      displayName: 'OnboardedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    onboardingStatus: {
      displayName: 'OnboardingStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tenantCode: {
      displayName: 'TenantCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new club-shinshi tenant onto the itonami growth-loop platform, initiating the onboarding pipeline and setting initial egress posture.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly legalEntityName: ActionParam.PrimitiveType<'string'>;

    readonly onboardedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly onboardingStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tenantCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new club-shinshi tenant onto the itonami growth-loop platform, initiating the onboarding pipeline and setting initial egress posture.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: onboardGrowthTenant.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<onboardGrowthTenant.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new club-shinshi tenant onto the itonami growth-loop platform, initiating the onboarding pipeline and setting initial egress posture.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} legalEntityName
 * @param {ActionParam.PrimitiveType<"timestamp">} [onboardedAt]
 * @param {ActionParam.PrimitiveType<"string">} onboardingStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} tenantCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface onboardGrowthTenant extends ActionDefinition<onboardGrowthTenant.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'onboardGrowthTenant';
    description: 'Registers a new club-shinshi tenant onto the itonami growth-loop platform, initiating the onboarding pipeline and setting initial egress posture.';
    displayName: 'Onboard Growth Tenant';
    modifiedEntities: {
      GrowthTenant: {
        created: true;
        modified: false;
      };
    };
    parameters: onboardGrowthTenant.ParamsDefinition;
    rid: 'ri.action.onboard-growth-tenant';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'onboard-growth-tenant';

    signatures: onboardGrowthTenant.Signatures;
  };
  apiName: 'onboardGrowthTenant';
  type: 'action';
  unsanitizedApiName: 'onboard-growth-tenant';
  osdkMetadata: typeof $osdkMetadata;
}

export const onboardGrowthTenant: onboardGrowthTenant = {
  apiName: 'onboardGrowthTenant',
  type: 'action',
  unsanitizedApiName: 'onboard-growth-tenant',
  osdkMetadata: $osdkMetadata,
};
