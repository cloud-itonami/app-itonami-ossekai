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

export namespace ArbitrageGapReport {
  export type PropertyKeys =
    | 'affectedSources'
    | 'cellId'
    | 'createdAt'
    | 'egressPermitted'
    | 'estimatedImpact'
    | 'executionMode'
    | 'gapSeverity'
    | 'generatedAt'
    | 'governanceStatus'
    | 'reportId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly generatingCell: $SingleLinkAccessor<OssekaiCell>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AffectedSources'
     */
    readonly affectedSources: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CellId'
     */
    readonly cellId: $PropType['string'] | undefined;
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
     *   display name: 'EstimatedImpact'
     */
    readonly estimatedImpact: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GapSeverity'
     */
    readonly gapSeverity: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReportId'
     */
    readonly reportId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<ArbitrageGapReport, ArbitrageGapReport.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ArbitrageGapReport.Props = keyof ArbitrageGapReport.Props,
  > = $Osdk.Instance<ArbitrageGapReport, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ArbitrageGapReport.Props = keyof ArbitrageGapReport.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ArbitrageGapReport extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ArbitrageGapReport';
  primaryKeyApiName: 'reportId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ArbitrageGapReport.ObjectSet;
    props: ArbitrageGapReport.Props;
    linksType: ArbitrageGapReport.Links;
    strictProps: ArbitrageGapReport.StrictProps;
    requiredProps: 'reportId';
    apiName: 'ArbitrageGapReport';
    description: 'An analytical report identifying information asymmetries and arbitrage opportunities within the commons domain.';
    displayName: 'Arbitrage Gap Report';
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
      generatingCell: $ObjectMetadata.Link<OssekaiCell, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'reportId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AffectedSources'
       */
      affectedSources: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CellId'
       */
      cellId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EstimatedImpact'
       */
      estimatedImpact: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GapSeverity'
       */
      gapSeverity: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportId'
       */
      reportId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.ArbitrageGapReport';
    status: 'ACTIVE';
    titleProperty: 'reportId';
    type: 'object';
    visibility: undefined;
  };
}

export const ArbitrageGapReport = {
  type: 'object',
  apiName: 'ArbitrageGapReport',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'reportId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ArbitrageGapReport',
  },
} satisfies ArbitrageGapReport & { internalDoNotUseMetadata: { rid: string } } as ArbitrageGapReport;
