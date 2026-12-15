import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishArbitrageReport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedSources: {
      displayName: 'AffectedSources';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    cellId: {
      displayName: 'CellId';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    estimatedImpact: {
      displayName: 'EstimatedImpact';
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
    gapSeverity: {
      displayName: 'GapSeverity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportId: {
      displayName: 'ReportId';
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
   * Publishes a newly generated arbitrage gap report to the aggregate publication pipeline for AT Protocol feed distribution.
   */
  export interface Params {
    readonly affectedSources: ActionParam.PrimitiveType<'integer'>;

    readonly cellId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedImpact: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gapSeverity: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reportId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a newly generated arbitrage gap report to the aggregate publication pipeline for AT Protocol feed distribution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishArbitrageReport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishArbitrageReport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a newly generated arbitrage gap report to the aggregate publication pipeline for AT Protocol feed distribution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} affectedSources
 * @param {ActionParam.PrimitiveType<"string">} [cellId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} estimatedImpact
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gapSeverity
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} reportId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishArbitrageReport extends ActionDefinition<publishArbitrageReport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishArbitrageReport';
    description: 'Publishes a newly generated arbitrage gap report to the aggregate publication pipeline for AT Protocol feed distribution.';
    displayName: 'Publish Arbitrage Gap Report';
    modifiedEntities: {
      ArbitrageGapReport: {
        created: true;
        modified: false;
      };
    };
    parameters: publishArbitrageReport.ParamsDefinition;
    rid: 'ri.action.publish-arbitrage-report';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-arbitrage-report';

    signatures: publishArbitrageReport.Signatures;
  };
  apiName: 'publishArbitrageReport';
  type: 'action';
  unsanitizedApiName: 'publish-arbitrage-report';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishArbitrageReport: publishArbitrageReport = {
  apiName: 'publishArbitrageReport',
  type: 'action',
  unsanitizedApiName: 'publish-arbitrage-report',
  osdkMetadata: $osdkMetadata,
};
