import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SafetyScreening } from './SafetyScreening.js';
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

export namespace DeviceReturn {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'finalInvoiceAmount'
    | 'governanceStatus'
    | 'handoffVerified'
    | 'returnId'
    | 'returnTimestamp'
    | 'satisfactionScore'
    | 'screeningId'
    | 'updatedAt'
    | 'validationDigest'
    | 'warrantyDays';

  export interface Links {
    readonly screeningRecord: $SingleLinkAccessor<SafetyScreening>;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FinalInvoiceAmount'
     */
    readonly finalInvoiceAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HandoffVerified'
     */
    readonly handoffVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReturnId'
     */
    readonly returnId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReturnTimestamp'
     */
    readonly returnTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SatisfactionScore'
     */
    readonly satisfactionScore: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScreeningId'
     */
    readonly screeningId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WarrantyDays'
     */
    readonly warrantyDays: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DeviceReturn, DeviceReturn.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeviceReturn.Props = keyof DeviceReturn.Props,
  > = $Osdk.Instance<DeviceReturn, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeviceReturn.Props = keyof DeviceReturn.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DeviceReturn extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DeviceReturn';
  primaryKeyApiName: 'returnId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DeviceReturn.ObjectSet;
    props: DeviceReturn.Props;
    linksType: DeviceReturn.Links;
    strictProps: DeviceReturn.StrictProps;
    requiredProps: 'returnId';
    apiName: 'DeviceReturn';
    description: 'Tracks the final return of a repaired device to its owner including handoff verification and post-return warranty.';
    displayName: 'Device Return Record';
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
      screeningRecord: $ObjectMetadata.Link<SafetyScreening, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'returnId';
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FinalInvoiceAmount'
       */
      finalInvoiceAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HandoffVerified'
       */
      handoffVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReturnId'
       */
      returnId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReturnTimestamp'
       */
      returnTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SatisfactionScore'
       */
      satisfactionScore: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScreeningId'
       */
      screeningId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WarrantyDays'
       */
      warrantyDays: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.DeviceReturn';
    status: 'ACTIVE';
    titleProperty: 'returnId';
    type: 'object';
    visibility: undefined;
  };
}

export const DeviceReturn = {
  type: 'object',
  apiName: 'DeviceReturn',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'returnId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DeviceReturn',
  },
} satisfies DeviceReturn & { internalDoNotUseMetadata: { rid: string } } as DeviceReturn;
