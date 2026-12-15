import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GovernorCheckResult } from './GovernorCheckResult.js';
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

export namespace SpecBasisCatalogEntry {
  export type PropertyKeys =
    | 'catalogEntryId'
    | 'checkResultId'
    | 'createdAt'
    | 'effectiveDate'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'regulationCode'
    | 'sourceAuthority'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly referencingCheckResult: $SingleLinkAccessor<GovernorCheckResult>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CatalogEntryId'
     */
    readonly catalogEntryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CheckResultId'
     */
    readonly checkResultId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveDate'
     */
    readonly effectiveDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegulationCode'
     */
    readonly regulationCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceAuthority'
     */
    readonly sourceAuthority: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SpecBasisCatalogEntry, SpecBasisCatalogEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SpecBasisCatalogEntry.Props = keyof SpecBasisCatalogEntry.Props,
  > = $Osdk.Instance<SpecBasisCatalogEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SpecBasisCatalogEntry.Props = keyof SpecBasisCatalogEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SpecBasisCatalogEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SpecBasisCatalogEntry';
  primaryKeyApiName: 'catalogEntryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SpecBasisCatalogEntry.ObjectSet;
    props: SpecBasisCatalogEntry.Props;
    linksType: SpecBasisCatalogEntry.Links;
    strictProps: SpecBasisCatalogEntry.StrictProps;
    requiredProps: 'catalogEntryId';
    apiName: 'SpecBasisCatalogEntry';
    description: 'A verified regulatory specification entry grounded in ARMDS, DGMP-DSP, RCCM-OHADA, or NIF-DGI government sources.';
    displayName: 'Spec-Basis Catalog Entry';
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
      referencingCheckResult: $ObjectMetadata.Link<GovernorCheckResult, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'catalogEntryId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CatalogEntryId'
       */
      catalogEntryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckResultId'
       */
      checkResultId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveDate'
       */
      effectiveDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegulationCode'
       */
      regulationCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceAuthority'
       */
      sourceAuthority: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SpecBasisCatalogEntry';
    status: 'ACTIVE';
    titleProperty: 'catalogEntryId';
    type: 'object';
    visibility: undefined;
  };
}

export const SpecBasisCatalogEntry = {
  type: 'object',
  apiName: 'SpecBasisCatalogEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'catalogEntryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SpecBasisCatalogEntry',
  },
} satisfies SpecBasisCatalogEntry & { internalDoNotUseMetadata: { rid: string } } as SpecBasisCatalogEntry;
