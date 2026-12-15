import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateGovernorChecks {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkName: {
      displayName: 'CheckName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkPriority: {
      displayName: 'CheckPriority';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    checkResultId: {
      displayName: 'CheckResultId';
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
    draftId: {
      displayName: 'DraftId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    evaluationTimestamp: {
      displayName: 'EvaluationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    passed: {
      displayName: 'Passed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Execute the 7 hard compliance checks in priority order against a submitted filing draft.
   */
  export interface Params {
    readonly checkName: ActionParam.PrimitiveType<'string'>;

    readonly checkPriority: ActionParam.PrimitiveType<'integer'>;

    readonly checkResultId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly draftId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evaluationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly passed: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute the 7 hard compliance checks in priority order against a submitted filing draft.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateGovernorChecks.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateGovernorChecks.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute the 7 hard compliance checks in priority order against a submitted filing draft.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkName
 * @param {ActionParam.PrimitiveType<"integer">} checkPriority
 * @param {ActionParam.PrimitiveType<"string">} checkResultId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [draftId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} passed
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateGovernorChecks extends ActionDefinition<evaluateGovernorChecks.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateGovernorChecks';
    description: 'Execute the 7 hard compliance checks in priority order against a submitted filing draft.';
    displayName: 'Evaluate Governor Checks';
    modifiedEntities: {
      GovernorCheckResult: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateGovernorChecks.ParamsDefinition;
    rid: 'ri.action.evaluate-governor-checks';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-governor-checks';

    signatures: evaluateGovernorChecks.Signatures;
  };
  apiName: 'evaluateGovernorChecks';
  type: 'action';
  unsanitizedApiName: 'evaluate-governor-checks';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateGovernorChecks: evaluateGovernorChecks = {
  apiName: 'evaluateGovernorChecks',
  type: 'action',
  unsanitizedApiName: 'evaluate-governor-checks',
  osdkMetadata: $osdkMetadata,
};
