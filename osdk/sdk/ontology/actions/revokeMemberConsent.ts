import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeMemberConsent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentStatus: {
      displayName: 'ConsentStatus';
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
    displayName: {
      displayName: 'DisplayName';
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
    joinedAt: {
      displayName: 'JoinedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memberId: {
      displayName: 'MemberId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordId: {
      displayName: 'RecordId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sbtTokenId: {
      displayName: 'SbtTokenId';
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
   * Revokes the consent status of an adherent member, halting all nudge delivery and digest subscriptions.
   */
  export interface Params {
    readonly consentStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly joinedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memberId: ActionParam.PrimitiveType<'string'>;

    readonly recordId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sbtTokenId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revokes the consent status of an adherent member, halting all nudge delivery and digest subscriptions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeMemberConsent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeMemberConsent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revokes the consent status of an adherent member, halting all nudge delivery and digest subscriptions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} consentStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [joinedAt]
 * @param {ActionParam.PrimitiveType<"string">} memberId
 * @param {ActionParam.PrimitiveType<"string">} [recordId]
 * @param {ActionParam.PrimitiveType<"string">} sbtTokenId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeMemberConsent extends ActionDefinition<revokeMemberConsent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeMemberConsent';
    description: 'Revokes the consent status of an adherent member, halting all nudge delivery and digest subscriptions.';
    displayName: 'Revoke Member Consent';
    modifiedEntities: {
      AdherentMember: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeMemberConsent.ParamsDefinition;
    rid: 'ri.action.revoke-member-consent';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-member-consent';

    signatures: revokeMemberConsent.Signatures;
  };
  apiName: 'revokeMemberConsent';
  type: 'action';
  unsanitizedApiName: 'revoke-member-consent';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeMemberConsent: revokeMemberConsent = {
  apiName: 'revokeMemberConsent',
  type: 'action',
  unsanitizedApiName: 'revoke-member-consent',
  osdkMetadata: $osdkMetadata,
};
