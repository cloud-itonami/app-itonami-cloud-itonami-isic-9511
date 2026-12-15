import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DiagnosticAssessment } from './DiagnosticAssessment.js';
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

export namespace RepairIntake {
  export type PropertyKeys =
    | 'createdAt'
    | 'deviceBrand'
    | 'deviceCategory'
    | 'deviceModel'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeId'
    | 'intakeTimestamp'
    | 'ownerContact'
    | 'ownerName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly diagnosticRecords: DiagnosticAssessment.ObjectSet;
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
     *   display name: 'DeviceBrand'
     */
    readonly deviceBrand: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeviceCategory'
     */
    readonly deviceCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeviceModel'
     */
    readonly deviceModel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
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
    readonly intakeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IntakeTimestamp'
     */
    readonly intakeTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OwnerContact'
     */
    readonly ownerContact: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OwnerName'
     */
    readonly ownerName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RepairIntake, RepairIntake.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RepairIntake.Props = keyof RepairIntake.Props,
  > = $Osdk.Instance<RepairIntake, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RepairIntake.Props = keyof RepairIntake.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RepairIntake extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RepairIntake';
  primaryKeyApiName: 'intakeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RepairIntake.ObjectSet;
    props: RepairIntake.Props;
    linksType: RepairIntake.Links;
    strictProps: RepairIntake.StrictProps;
    requiredProps: 'intakeId';
    apiName: 'RepairIntake';
    description: 'Tracks a device submitted for community ICT repair, including owner identity, device details, and intake timestamp.';
    displayName: 'Repair Intake Record';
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
      diagnosticRecords: $ObjectMetadata.Link<DiagnosticAssessment, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'intakeId';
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
       *   display name: 'DeviceBrand'
       */
      deviceBrand: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeviceCategory'
       */
      deviceCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeviceModel'
       */
      deviceModel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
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
      intakeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeTimestamp'
       */
      intakeTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OwnerContact'
       */
      ownerContact: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OwnerName'
       */
      ownerName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RepairIntake';
    status: 'ACTIVE';
    titleProperty: 'intakeId';
    type: 'object';
    visibility: undefined;
  };
}

export const RepairIntake = {
  type: 'object',
  apiName: 'RepairIntake',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'intakeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RepairIntake',
  },
} satisfies RepairIntake & { internalDoNotUseMetadata: { rid: string } } as RepairIntake;
