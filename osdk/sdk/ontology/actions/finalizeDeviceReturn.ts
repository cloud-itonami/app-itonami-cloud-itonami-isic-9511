import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeDeviceReturn {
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    finalInvoiceAmount: {
      displayName: 'FinalInvoiceAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    handoffVerified: {
      displayName: 'HandoffVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    returnId: {
      displayName: 'ReturnId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    returnTimestamp: {
      displayName: 'ReturnTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    satisfactionScore: {
      displayName: 'SatisfactionScore';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    screeningId: {
      displayName: 'ScreeningId';
      multiplicity: false;
      nullable: true;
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
    warrantyDays: {
      displayName: 'WarrantyDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Completes the identity-verified handoff of a repaired device back to its owner.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalInvoiceAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handoffVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly returnId: ActionParam.PrimitiveType<'string'>;

    readonly returnTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly satisfactionScore?: ActionParam.PrimitiveType<'integer'> | null;

    readonly screeningId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly warrantyDays: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Completes the identity-verified handoff of a repaired device back to its owner.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeDeviceReturn.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeDeviceReturn.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Completes the identity-verified handoff of a repaired device back to its owner.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [finalInvoiceAmount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} handoffVerified
 * @param {ActionParam.PrimitiveType<"string">} returnId
 * @param {ActionParam.PrimitiveType<"timestamp">} returnTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} [satisfactionScore]
 * @param {ActionParam.PrimitiveType<"string">} [screeningId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} warrantyDays
 */
export interface finalizeDeviceReturn extends ActionDefinition<finalizeDeviceReturn.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeDeviceReturn';
    description: 'Completes the identity-verified handoff of a repaired device back to its owner.';
    displayName: 'Finalize Device Return';
    modifiedEntities: {
      DeviceReturn: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeDeviceReturn.ParamsDefinition;
    rid: 'ri.action.finalize-device-return';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-device-return';

    signatures: finalizeDeviceReturn.Signatures;
  };
  apiName: 'finalizeDeviceReturn';
  type: 'action';
  unsanitizedApiName: 'finalize-device-return';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeDeviceReturn: finalizeDeviceReturn = {
  apiName: 'finalizeDeviceReturn',
  type: 'action',
  unsanitizedApiName: 'finalize-device-return',
  osdkMetadata: $osdkMetadata,
};
