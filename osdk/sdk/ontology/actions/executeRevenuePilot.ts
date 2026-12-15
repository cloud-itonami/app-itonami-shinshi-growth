import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeRevenuePilot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    runLabel: {
      displayName: 'RunLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    tickCount: {
      displayName: 'TickCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalRevenueDelta: {
      displayName: 'TotalRevenueDelta';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Launches a new revenue agent pilot run for a tenant using the revenue_pilot.kotoba simulation loop.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly runLabel: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly tickCount: ActionParam.PrimitiveType<'integer'>;

    readonly totalRevenueDelta: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Launches a new revenue agent pilot run for a tenant using the revenue_pilot.kotoba simulation loop.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeRevenuePilot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeRevenuePilot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Launches a new revenue agent pilot run for a tenant using the revenue_pilot.kotoba simulation loop.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"string">} runLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"integer">} tickCount
 * @param {ActionParam.PrimitiveType<"double">} totalRevenueDelta
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeRevenuePilot extends ActionDefinition<executeRevenuePilot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeRevenuePilot';
    description: 'Launches a new revenue agent pilot run for a tenant using the revenue_pilot.kotoba simulation loop.';
    displayName: 'Execute Revenue Pilot';
    modifiedEntities: {
      RevenuePilotRun: {
        created: true;
        modified: false;
      };
    };
    parameters: executeRevenuePilot.ParamsDefinition;
    rid: 'ri.action.execute-revenue-pilot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-revenue-pilot';

    signatures: executeRevenuePilot.Signatures;
  };
  apiName: 'executeRevenuePilot';
  type: 'action';
  unsanitizedApiName: 'execute-revenue-pilot';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeRevenuePilot: executeRevenuePilot = {
  apiName: 'executeRevenuePilot',
  type: 'action',
  unsanitizedApiName: 'execute-revenue-pilot',
  osdkMetadata: $osdkMetadata,
};
