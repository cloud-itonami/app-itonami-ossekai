import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueWellbecomingNudge {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisoryId: {
      displayName: 'AdvisoryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    advisoryType: {
      displayName: 'AdvisoryType';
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
    deliveryChannel: {
      displayName: 'DeliveryChannel';
      multiplicity: false;
      nullable: false;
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
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memberId: {
      displayName: 'MemberId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    urgencyLevel: {
      displayName: 'UrgencyLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Issues a proactive wellbecoming advisory to opted-in adherent members via AT Protocol mention or custom feed generator.
   */
  export interface Params {
    readonly advisoryId: ActionParam.PrimitiveType<'string'>;

    readonly advisoryType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryChannel: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memberId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urgencyLevel: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Issues a proactive wellbecoming advisory to opted-in adherent members via AT Protocol mention or custom feed generator.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueWellbecomingNudge.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueWellbecomingNudge.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Issues a proactive wellbecoming advisory to opted-in adherent members via AT Protocol mention or custom feed generator.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} advisoryId
 * @param {ActionParam.PrimitiveType<"string">} advisoryType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deliveryChannel
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"string">} [memberId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} urgencyLevel
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueWellbecomingNudge extends ActionDefinition<issueWellbecomingNudge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueWellbecomingNudge';
    description: 'Issues a proactive wellbecoming advisory to opted-in adherent members via AT Protocol mention or custom feed generator.';
    displayName: 'Issue Wellbecoming Nudge';
    modifiedEntities: {
      WellbecomingAdvisory: {
        created: true;
        modified: false;
      };
    };
    parameters: issueWellbecomingNudge.ParamsDefinition;
    rid: 'ri.action.issue-wellbecoming-nudge';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-wellbecoming-nudge';

    signatures: issueWellbecomingNudge.Signatures;
  };
  apiName: 'issueWellbecomingNudge';
  type: 'action';
  unsanitizedApiName: 'issue-wellbecoming-nudge';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueWellbecomingNudge: issueWellbecomingNudge = {
  apiName: 'issueWellbecomingNudge',
  type: 'action',
  unsanitizedApiName: 'issue-wellbecoming-nudge',
  osdkMetadata: $osdkMetadata,
};
