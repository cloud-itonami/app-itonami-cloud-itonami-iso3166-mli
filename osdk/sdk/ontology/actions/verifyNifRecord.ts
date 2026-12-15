import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyNifRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isFlagshipRisk: {
      displayName: 'IsFlagshipRisk';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    linkedEntityId: {
      displayName: 'LinkedEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nifId: {
      displayName: 'NifId';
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
    verificationDate: {
      displayName: 'VerificationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    verificationStatus: {
      displayName: 'VerificationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Run a DGI verification check on an NIF record and update its verification status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFlagshipRisk?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly linkedEntityId: ActionParam.PrimitiveType<'string'>;

    readonly nifId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly verificationStatus: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run a DGI verification check on an NIF record and update its verification status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyNifRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyNifRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run a DGI verification check on an NIF record and update its verification status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFlagshipRisk]
 * @param {ActionParam.PrimitiveType<"string">} linkedEntityId
 * @param {ActionParam.PrimitiveType<"string">} nifId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verificationDate
 * @param {ActionParam.PrimitiveType<"string">} verificationStatus
 */
export interface verifyNifRecord extends ActionDefinition<verifyNifRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyNifRecord';
    description: 'Run a DGI verification check on an NIF record and update its verification status.';
    displayName: 'Verify NIF Record';
    modifiedEntities: {
      NifRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyNifRecord.ParamsDefinition;
    rid: 'ri.action.verify-nif-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-nif-record';

    signatures: verifyNifRecord.Signatures;
  };
  apiName: 'verifyNifRecord';
  type: 'action';
  unsanitizedApiName: 'verify-nif-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyNifRecord: verifyNifRecord = {
  apiName: 'verifyNifRecord',
  type: 'action',
  unsanitizedApiName: 'verify-nif-record',
  osdkMetadata: $osdkMetadata,
};
