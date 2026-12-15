import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeDiagnosticAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    diagnosticianId: {
      displayName: 'DiagnosticianId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    diagnosticId: {
      displayName: 'DiagnosticId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    diagnosticTimestamp: {
      displayName: 'DiagnosticTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    estimatedHours: {
      displayName: 'EstimatedHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    faultCode: {
      displayName: 'FaultCode';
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
      nullable: true;
      type: 'string';
    };
    partsRequired: {
      displayName: 'PartsRequired';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Records the completed technical diagnosis including fault code, severity, and repair estimate.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diagnosticianId?: ActionParam.PrimitiveType<'string'> | null;

    readonly diagnosticId: ActionParam.PrimitiveType<'string'>;

    readonly diagnosticTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedHours: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly faultCode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly partsRequired?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the completed technical diagnosis including fault code, severity, and repair estimate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeDiagnosticAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeDiagnosticAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the completed technical diagnosis including fault code, severity, and repair estimate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [diagnosticianId]
 * @param {ActionParam.PrimitiveType<"string">} diagnosticId
 * @param {ActionParam.PrimitiveType<"timestamp">} [diagnosticTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} estimatedHours
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} faultCode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [intakeId]
 * @param {ActionParam.PrimitiveType<"string">} [partsRequired]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeDiagnosticAssessment extends ActionDefinition<completeDiagnosticAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeDiagnosticAssessment';
    description: 'Records the completed technical diagnosis including fault code, severity, and repair estimate.';
    displayName: 'Complete Diagnostic Assessment';
    modifiedEntities: {
      DiagnosticAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: completeDiagnosticAssessment.ParamsDefinition;
    rid: 'ri.action.complete-diagnostic-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-diagnostic-assessment';

    signatures: completeDiagnosticAssessment.Signatures;
  };
  apiName: 'completeDiagnosticAssessment';
  type: 'action';
  unsanitizedApiName: 'complete-diagnostic-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeDiagnosticAssessment: completeDiagnosticAssessment = {
  apiName: 'completeDiagnosticAssessment',
  type: 'action',
  unsanitizedApiName: 'complete-diagnostic-assessment',
  osdkMetadata: $osdkMetadata,
};
