import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FilingDraft } from './FilingDraft.js';
import type { SpecBasisCatalogEntry } from './SpecBasisCatalogEntry.js';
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

export namespace GovernorCheckResult {
  export type PropertyKeys =
    | 'checkName'
    | 'checkPriority'
    | 'checkResultId'
    | 'createdAt'
    | 'draftId'
    | 'egressPermitted'
    | 'evaluationTimestamp'
    | 'executionMode'
    | 'governanceStatus'
    | 'passed'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly evaluatedDraft: $SingleLinkAccessor<FilingDraft>;
    readonly referencedSpecBasisEntries: SpecBasisCatalogEntry.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CheckName'
     */
    readonly checkName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckPriority'
     */
    readonly checkPriority: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckResultId'
     */
    readonly checkResultId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DraftId'
     */
    readonly draftId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvaluationTimestamp'
     */
    readonly evaluationTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'Passed'
     */
    readonly passed: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GovernorCheckResult, GovernorCheckResult.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernorCheckResult.Props = keyof GovernorCheckResult.Props,
  > = $Osdk.Instance<GovernorCheckResult, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernorCheckResult.Props = keyof GovernorCheckResult.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GovernorCheckResult extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GovernorCheckResult';
  primaryKeyApiName: 'checkResultId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GovernorCheckResult.ObjectSet;
    props: GovernorCheckResult.Props;
    linksType: GovernorCheckResult.Links;
    strictProps: GovernorCheckResult.StrictProps;
    requiredProps: 'checkResultId';
    apiName: 'GovernorCheckResult';
    description: 'The outcome of one of the 7 hard compliance checks executed by the Market-Entry Compliance Governor.';
    displayName: 'Governor Check Result';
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
      evaluatedDraft: $ObjectMetadata.Link<FilingDraft, false>;
      referencedSpecBasisEntries: $ObjectMetadata.Link<SpecBasisCatalogEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'checkResultId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CheckName'
       */
      checkName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckPriority'
       */
      checkPriority: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckResultId'
       */
      checkResultId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DraftId'
       */
      draftId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvaluationTimestamp'
       */
      evaluationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'Passed'
       */
      passed: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.GovernorCheckResult';
    status: 'ACTIVE';
    titleProperty: 'checkResultId';
    type: 'object';
    visibility: undefined;
  };
}

export const GovernorCheckResult = {
  type: 'object',
  apiName: 'GovernorCheckResult',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'checkResultId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GovernorCheckResult',
  },
} satisfies GovernorCheckResult & { internalDoNotUseMetadata: { rid: string } } as GovernorCheckResult;
