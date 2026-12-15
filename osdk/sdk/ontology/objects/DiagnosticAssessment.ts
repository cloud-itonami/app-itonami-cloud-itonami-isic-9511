import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RepairIntake } from './RepairIntake.js';
import type { RegulatoryAssessment } from './RegulatoryAssessment.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DiagnosticAssessment {
  export type PropertyKeys =
    | 'createdAt'
    | 'diagnosticianId'
    | 'diagnosticId'
    | 'diagnosticTimestamp'
    | 'egressPermitted'
    | 'estimatedHours'
    | 'executionMode'
    | 'faultCode'
    | 'governanceStatus'
    | 'intakeId'
    | 'partsRequired'
    | 'severityLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly intakeRecord: $SingleLinkAccessor<RepairIntake>;
    readonly regulatoryRecords: RegulatoryAssessment.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DiagnosticianId'
     */
    readonly diagnosticianId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DiagnosticId'
     */
    readonly diagnosticId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DiagnosticTimestamp'
     */
    readonly diagnosticTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedHours'
     */
    readonly estimatedHours: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FaultCode'
     */
    readonly faultCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeId'
     */
    readonly intakeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PartsRequired'
     */
    readonly partsRequired: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeverityLevel'
     */
    readonly severityLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DiagnosticAssessment, DiagnosticAssessment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DiagnosticAssessment.Props = keyof DiagnosticAssessment.Props,
  > = $Osdk.Instance<DiagnosticAssessment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DiagnosticAssessment.Props = keyof DiagnosticAssessment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DiagnosticAssessment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DiagnosticAssessment';
  primaryKeyApiName: 'diagnosticId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DiagnosticAssessment.ObjectSet;
    props: DiagnosticAssessment.Props;
    linksType: DiagnosticAssessment.Links;
    strictProps: DiagnosticAssessment.StrictProps;
    requiredProps: 'diagnosticId';
    apiName: 'DiagnosticAssessment';
    description: 'Records the technical diagnosis of a repaired device including fault classification, severity, and recommended repair path.';
    displayName: 'Diagnostic Assessment';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      intakeRecord: $ObjectMetadata.Link<RepairIntake, false>;
      regulatoryRecords: $ObjectMetadata.Link<RegulatoryAssessment, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'diagnosticId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DiagnosticianId'
       */
      diagnosticianId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DiagnosticId'
       */
      diagnosticId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DiagnosticTimestamp'
       */
      diagnosticTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedHours'
       */
      estimatedHours: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FaultCode'
       */
      faultCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeId'
       */
      intakeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PartsRequired'
       */
      partsRequired: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeverityLevel'
       */
      severityLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DiagnosticAssessment';
    status: 'ACTIVE';
    titleProperty: 'diagnosticId';
    type: 'object';
    visibility: undefined;
  };
}

export const DiagnosticAssessment = {
  type: 'object',
  apiName: 'DiagnosticAssessment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'diagnosticId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DiagnosticAssessment',
  },
} satisfies DiagnosticAssessment & { internalDoNotUseMetadata: { rid: string } } as DiagnosticAssessment;
