import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductSafetyScreening {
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
    electricalSafetyResult: {
      displayName: 'ElectricalSafetyResult';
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
    functionalIntegrityResult: {
      displayName: 'FunctionalIntegrityResult';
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
    mediaSanitizationResult: {
      displayName: 'MediaSanitizationResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    screeningId: {
      displayName: 'ScreeningId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningTechnicianId: {
      displayName: 'ScreeningTechnicianId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    screeningTimestamp: {
      displayName: 'ScreeningTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Performs post-repair electrical safety, functional integrity, and media-sanitization checks.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly electricalSafetyResult: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly functionalIntegrityResult: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mediaSanitizationResult: ActionParam.PrimitiveType<'string'>;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly screeningId: ActionParam.PrimitiveType<'string'>;

    readonly screeningTechnicianId?: ActionParam.PrimitiveType<'string'> | null;

    readonly screeningTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Performs post-repair electrical safety, functional integrity, and media-sanitization checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductSafetyScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductSafetyScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Performs post-repair electrical safety, functional integrity, and media-sanitization checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} electricalSafetyResult
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} functionalIntegrityResult
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} mediaSanitizationResult
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"string">} screeningId
 * @param {ActionParam.PrimitiveType<"string">} [screeningTechnicianId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [screeningTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductSafetyScreening extends ActionDefinition<conductSafetyScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductSafetyScreening';
    description: 'Performs post-repair electrical safety, functional integrity, and media-sanitization checks.';
    displayName: 'Conduct Safety Screening';
    modifiedEntities: {
      SafetyScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: conductSafetyScreening.ParamsDefinition;
    rid: 'ri.action.conduct-safety-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-safety-screening';

    signatures: conductSafetyScreening.Signatures;
  };
  apiName: 'conductSafetyScreening';
  type: 'action';
  unsanitizedApiName: 'conduct-safety-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductSafetyScreening: conductSafetyScreening = {
  apiName: 'conductSafetyScreening',
  type: 'action',
  unsanitizedApiName: 'conduct-safety-screening',
  osdkMetadata: $osdkMetadata,
};
