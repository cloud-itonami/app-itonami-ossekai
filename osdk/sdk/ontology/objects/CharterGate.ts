import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OssekaiCell } from './OssekaiCell.js';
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

export namespace CharterGate {
  export type PropertyKeys =
    | 'constraintType'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'gateId'
    | 'gateName'
    | 'governanceStatus'
    | 'isEnforced'
    | 'lastEvaluated'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly constrainedCells: OssekaiCell.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConstraintType'
     */
    readonly constraintType: $PropType['string'] | undefined;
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
     *   display name: 'GateId'
     */
    readonly gateId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GateName'
     */
    readonly gateName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsEnforced'
     */
    readonly isEnforced: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastEvaluated'
     */
    readonly lastEvaluated: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CharterGate, CharterGate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CharterGate.Props = keyof CharterGate.Props,
  > = $Osdk.Instance<CharterGate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CharterGate.Props = keyof CharterGate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CharterGate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CharterGate';
  primaryKeyApiName: 'gateId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CharterGate.ObjectSet;
    props: CharterGate.Props;
    linksType: CharterGate.Links;
    strictProps: CharterGate.StrictProps;
    requiredProps: 'gateId';
    apiName: 'CharterGate';
    description: 'A governance gate derived from the organizational charter that validates actions against constitutional constraints.';
    displayName: 'Charter Gate';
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
      constrainedCells: $ObjectMetadata.Link<OssekaiCell, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'gateId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConstraintType'
       */
      constraintType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GateId'
       */
      gateId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GateName'
       */
      gateName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsEnforced'
       */
      isEnforced: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastEvaluated'
       */
      lastEvaluated: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.CharterGate';
    status: 'ACTIVE';
    titleProperty: 'gateId';
    type: 'object';
    visibility: undefined;
  };
}

export const CharterGate = {
  type: 'object',
  apiName: 'CharterGate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'gateId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CharterGate',
  },
} satisfies CharterGate & { internalDoNotUseMetadata: { rid: string } } as CharterGate;
