import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRepairIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deviceBrand: {
      displayName: 'DeviceBrand';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deviceCategory: {
      displayName: 'DeviceCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deviceModel: {
      displayName: 'DeviceModel';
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
    intakeId: {
      displayName: 'IntakeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ownerContact: {
      displayName: 'OwnerContact';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ownerName: {
      displayName: 'OwnerName';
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
  };

  /**
   * Creates a new repair intake record when a device is submitted for community repair.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deviceBrand: ActionParam.PrimitiveType<'string'>;

    readonly deviceCategory: ActionParam.PrimitiveType<'string'>;

    readonly deviceModel: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeId: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ownerContact?: ActionParam.PrimitiveType<'string'> | null;

    readonly ownerName?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new repair intake record when a device is submitted for community repair.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRepairIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRepairIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new repair intake record when a device is submitted for community repair.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deviceBrand
 * @param {ActionParam.PrimitiveType<"string">} deviceCategory
 * @param {ActionParam.PrimitiveType<"string">} deviceModel
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} intakeId
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [ownerContact]
 * @param {ActionParam.PrimitiveType<"string">} [ownerName]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerRepairIntake extends ActionDefinition<registerRepairIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRepairIntake';
    description: 'Creates a new repair intake record when a device is submitted for community repair.';
    displayName: 'Register Repair Intake';
    modifiedEntities: {
      RepairIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRepairIntake.ParamsDefinition;
    rid: 'ri.action.register-repair-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-repair-intake';

    signatures: registerRepairIntake.Signatures;
  };
  apiName: 'registerRepairIntake';
  type: 'action';
  unsanitizedApiName: 'register-repair-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRepairIntake: registerRepairIntake = {
  apiName: 'registerRepairIntake',
  type: 'action',
  unsanitizedApiName: 'register-repair-intake',
  osdkMetadata: $osdkMetadata,
};
