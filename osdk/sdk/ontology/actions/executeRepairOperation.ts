import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeRepairOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    laborCost: {
      displayName: 'LaborCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    partsCost: {
      displayName: 'PartsCost';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    regulatoryId: {
      displayName: 'RegulatoryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    technicianId: {
      displayName: 'TechnicianId';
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
   * Advances the repair workflow through phases and records technician labor and parts costs.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhase: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly laborCost: ActionParam.PrimitiveType<'double'>;

    readonly operationId: ActionParam.PrimitiveType<'string'>;

    readonly partsCost?: ActionParam.PrimitiveType<'double'> | null;

    readonly regulatoryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly technicianId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advances the repair workflow through phases and records technician labor and parts costs.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeRepairOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeRepairOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advances the repair workflow through phases and records technician labor and parts costs.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentPhase
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} laborCost
 * @param {ActionParam.PrimitiveType<"string">} operationId
 * @param {ActionParam.PrimitiveType<"double">} [partsCost]
 * @param {ActionParam.PrimitiveType<"string">} [regulatoryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"string">} technicianId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeRepairOperation extends ActionDefinition<executeRepairOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeRepairOperation';
    description: 'Advances the repair workflow through phases and records technician labor and parts costs.';
    displayName: 'Execute Repair Operation';
    modifiedEntities: {
      RepairOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: executeRepairOperation.ParamsDefinition;
    rid: 'ri.action.execute-repair-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-repair-operation';

    signatures: executeRepairOperation.Signatures;
  };
  apiName: 'executeRepairOperation';
  type: 'action';
  unsanitizedApiName: 'execute-repair-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeRepairOperation: executeRepairOperation = {
  apiName: 'executeRepairOperation',
  type: 'action',
  unsanitizedApiName: 'execute-repair-operation',
  osdkMetadata: $osdkMetadata,
};
