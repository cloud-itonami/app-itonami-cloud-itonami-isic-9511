import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RepairOperation } from './RepairOperation.js';
import type { DeviceReturn } from './DeviceReturn.js';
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

export namespace SafetyScreening {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'electricalSafetyResult'
    | 'executionMode'
    | 'functionalIntegrityResult'
    | 'governanceStatus'
    | 'mediaSanitizationResult'
    | 'operationId'
    | 'screeningId'
    | 'screeningTechnicianId'
    | 'screeningTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly repairOperation: $SingleLinkAccessor<RepairOperation>;
    readonly returnRecords: DeviceReturn.ObjectSet;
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
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ElectricalSafetyResult'
     */
    readonly electricalSafetyResult: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FunctionalIntegrityResult'
     */
    readonly functionalIntegrityResult: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MediaSanitizationResult'
     */
    readonly mediaSanitizationResult: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScreeningId'
     */
    readonly screeningId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ScreeningTechnicianId'
     */
    readonly screeningTechnicianId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScreeningTimestamp'
     */
    readonly screeningTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SafetyScreening, SafetyScreening.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SafetyScreening.Props = keyof SafetyScreening.Props,
  > = $Osdk.Instance<SafetyScreening, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SafetyScreening.Props = keyof SafetyScreening.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SafetyScreening extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SafetyScreening';
  primaryKeyApiName: 'screeningId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SafetyScreening.ObjectSet;
    props: SafetyScreening.Props;
    linksType: SafetyScreening.Links;
    strictProps: SafetyScreening.StrictProps;
    requiredProps: 'screeningId';
    apiName: 'SafetyScreening';
    description: 'Records post-repair electrical safety, functional integrity, and media-sanitization screening results.';
    displayName: 'Post-Repair Safety Screening';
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
      repairOperation: $ObjectMetadata.Link<RepairOperation, false>;
      returnRecords: $ObjectMetadata.Link<DeviceReturn, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'screeningId';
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
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ElectricalSafetyResult'
       */
      electricalSafetyResult: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FunctionalIntegrityResult'
       */
      functionalIntegrityResult: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MediaSanitizationResult'
       */
      mediaSanitizationResult: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScreeningId'
       */
      screeningId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScreeningTechnicianId'
       */
      screeningTechnicianId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScreeningTimestamp'
       */
      screeningTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.SafetyScreening';
    status: 'ACTIVE';
    titleProperty: 'screeningId';
    type: 'object';
    visibility: undefined;
  };
}

export const SafetyScreening = {
  type: 'object',
  apiName: 'SafetyScreening',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'screeningId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SafetyScreening',
  },
} satisfies SafetyScreening & { internalDoNotUseMetadata: { rid: string } } as SafetyScreening;
