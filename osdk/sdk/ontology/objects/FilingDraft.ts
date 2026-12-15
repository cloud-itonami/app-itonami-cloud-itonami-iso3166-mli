import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RccmEntity } from './RccmEntity.js';
import type { GovernorCheckResult } from './GovernorCheckResult.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace FilingDraft {
  export type PropertyKeys =
    | 'createdAt'
    | 'draftId'
    | 'draftTimestamp'
    | 'egressPermitted'
    | 'engagementFeeAmount'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isDoubleDraft'
    | 'linkedEntityId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly auditLedgerEntries: AuditLedgerEntry.ObjectSet;
    readonly checkResults: GovernorCheckResult.ObjectSet;
    readonly parentEntity: $SingleLinkAccessor<RccmEntity>;
  }

  export interface Props {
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
    readonly draftId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DraftTimestamp'
     */
    readonly draftTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EngagementFeeAmount'
     */
    readonly engagementFeeAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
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
     *   display name: 'IsDoubleDraft'
     */
    readonly isDoubleDraft: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LinkedEntityId'
     */
    readonly linkedEntityId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FilingDraft, FilingDraft.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FilingDraft.Props = keyof FilingDraft.Props,
  > = $Osdk.Instance<FilingDraft, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FilingDraft.Props = keyof FilingDraft.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FilingDraft extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FilingDraft';
  primaryKeyApiName: 'draftId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FilingDraft.ObjectSet;
    props: FilingDraft.Props;
    linksType: FilingDraft.Links;
    strictProps: FilingDraft.StrictProps;
    requiredProps: 'draftId';
    apiName: 'FilingDraft';
    description: 'A draft market-entry filing record constructed by the registry module before submission.';
    displayName: 'Filing Draft';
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
      auditLedgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      checkResults: $ObjectMetadata.Link<GovernorCheckResult, true>;
      parentEntity: $ObjectMetadata.Link<RccmEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'draftId';
    primaryKeyType: 'string';
    properties: {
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
      draftId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DraftTimestamp'
       */
      draftTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EngagementFeeAmount'
       */
      engagementFeeAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsDoubleDraft'
       */
      isDoubleDraft: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkedEntityId'
       */
      linkedEntityId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.FilingDraft';
    status: 'ACTIVE';
    titleProperty: 'draftId';
    type: 'object';
    visibility: undefined;
  };
}

export const FilingDraft = {
  type: 'object',
  apiName: 'FilingDraft',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'draftId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FilingDraft',
  },
} satisfies FilingDraft & { internalDoNotUseMetadata: { rid: string } } as FilingDraft;
