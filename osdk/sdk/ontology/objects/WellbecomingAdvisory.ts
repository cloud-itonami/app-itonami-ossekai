import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AdherentMember } from './AdherentMember.js';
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

export namespace WellbecomingAdvisory {
  export type PropertyKeys =
    | 'advisoryId'
    | 'advisoryType'
    | 'createdAt'
    | 'deliveryChannel'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'issuedAt'
    | 'memberId'
    | 'updatedAt'
    | 'urgencyLevel'
    | 'validationDigest';

  export interface Links {
    readonly recipientMember: $SingleLinkAccessor<AdherentMember>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdvisoryId'
     */
    readonly advisoryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AdvisoryType'
     */
    readonly advisoryType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeliveryChannel'
     */
    readonly deliveryChannel: $PropType['string'] | undefined;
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
     *   display name: 'IssuedAt'
     */
    readonly issuedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberId'
     */
    readonly memberId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UrgencyLevel'
     */
    readonly urgencyLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WellbecomingAdvisory, WellbecomingAdvisory.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WellbecomingAdvisory.Props = keyof WellbecomingAdvisory.Props,
  > = $Osdk.Instance<WellbecomingAdvisory, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WellbecomingAdvisory.Props = keyof WellbecomingAdvisory.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WellbecomingAdvisory extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WellbecomingAdvisory';
  primaryKeyApiName: 'advisoryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WellbecomingAdvisory.ObjectSet;
    props: WellbecomingAdvisory.Props;
    linksType: WellbecomingAdvisory.Links;
    strictProps: WellbecomingAdvisory.StrictProps;
    requiredProps: 'advisoryId';
    apiName: 'WellbecomingAdvisory';
    description: 'A proactive caring notification issued to opted-in members promoting wellbecoming and emergency guidance.';
    displayName: 'Wellbecoming Advisory';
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
      recipientMember: $ObjectMetadata.Link<AdherentMember, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'advisoryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdvisoryId'
       */
      advisoryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AdvisoryType'
       */
      advisoryType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveryChannel'
       */
      deliveryChannel: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IssuedAt'
       */
      issuedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberId'
       */
      memberId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UrgencyLevel'
       */
      urgencyLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WellbecomingAdvisory';
    status: 'ACTIVE';
    titleProperty: 'advisoryId';
    type: 'object';
    visibility: undefined;
  };
}

export const WellbecomingAdvisory = {
  type: 'object',
  apiName: 'WellbecomingAdvisory',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'advisoryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WellbecomingAdvisory',
  },
} satisfies WellbecomingAdvisory & { internalDoNotUseMetadata: { rid: string } } as WellbecomingAdvisory;
