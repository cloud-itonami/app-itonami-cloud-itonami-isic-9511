import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace performRegulatoryScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentTimestamp: {
      displayName: 'AssessmentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    complianceNotes: {
      displayName: 'ComplianceNotes';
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
    diagnosticId: {
      displayName: 'DiagnosticId';
      multiplicity: false;
      nullable: true;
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
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mediaSanitizationRequired: {
      displayName: 'MediaSanitizationRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    regulatoryId: {
      displayName: 'RegulatoryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    safetyScreeningResult: {
      displayName: 'SafetyScreeningResult';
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
   * Executes jurisdiction-specific consumer-product-safety and media-sanitization regulatory evaluation.
   */
  export interface Params {
    readonly assessmentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly complianceNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diagnosticId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly mediaSanitizationRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly regulatoryId: ActionParam.PrimitiveType<'string'>;

    readonly safetyScreeningResult: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes jurisdiction-specific consumer-product-safety and media-sanitization regulatory evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: performRegulatoryScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<performRegulatoryScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes jurisdiction-specific consumer-product-safety and media-sanitization regulatory evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [complianceNotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [diagnosticId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"boolean">} mediaSanitizationRequired
 * @param {ActionParam.PrimitiveType<"string">} regulatoryId
 * @param {ActionParam.PrimitiveType<"string">} safetyScreeningResult
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface performRegulatoryScreening extends ActionDefinition<performRegulatoryScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'performRegulatoryScreening';
    description: 'Executes jurisdiction-specific consumer-product-safety and media-sanitization regulatory evaluation.';
    displayName: 'Perform Regulatory Screening';
    modifiedEntities: {
      RegulatoryAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: performRegulatoryScreening.ParamsDefinition;
    rid: 'ri.action.perform-regulatory-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'perform-regulatory-screening';

    signatures: performRegulatoryScreening.Signatures;
  };
  apiName: 'performRegulatoryScreening';
  type: 'action';
  unsanitizedApiName: 'perform-regulatory-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const performRegulatoryScreening: performRegulatoryScreening = {
  apiName: 'performRegulatoryScreening',
  type: 'action',
  unsanitizedApiName: 'perform-regulatory-screening',
  osdkMetadata: $osdkMetadata,
};
