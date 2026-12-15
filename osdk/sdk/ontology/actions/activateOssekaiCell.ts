import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateOssekaiCell {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cellId: {
      displayName: 'CellId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cellMode: {
      displayName: 'CellMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cellName: {
      displayName: 'CellName';
      multiplicity: false;
      nullable: false;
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastActivation: {
      displayName: 'LastActivation';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Activates a specific cell within the ossekai organism, setting it to operational mode and recording the activation timestamp.
   */
  export interface Params {
    readonly cellId: ActionParam.PrimitiveType<'string'>;

    readonly cellMode: ActionParam.PrimitiveType<'string'>;

    readonly cellName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastActivation?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a specific cell within the ossekai organism, setting it to operational mode and recording the activation timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateOssekaiCell.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateOssekaiCell.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a specific cell within the ossekai organism, setting it to operational mode and recording the activation timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} cellId
 * @param {ActionParam.PrimitiveType<"string">} cellMode
 * @param {ActionParam.PrimitiveType<"string">} cellName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [gateId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastActivation]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateOssekaiCell extends ActionDefinition<activateOssekaiCell.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateOssekaiCell';
    description: 'Activates a specific cell within the ossekai organism, setting it to operational mode and recording the activation timestamp.';
    displayName: 'Activate Ossekai Cell';
    modifiedEntities: {
      OssekaiCell: {
        created: true;
        modified: false;
      };
    };
    parameters: activateOssekaiCell.ParamsDefinition;
    rid: 'ri.action.activate-ossekai-cell';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-ossekai-cell';

    signatures: activateOssekaiCell.Signatures;
  };
  apiName: 'activateOssekaiCell';
  type: 'action';
  unsanitizedApiName: 'activate-ossekai-cell';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateOssekaiCell: activateOssekaiCell = {
  apiName: 'activateOssekaiCell',
  type: 'action',
  unsanitizedApiName: 'activate-ossekai-cell',
  osdkMetadata: $osdkMetadata,
};
