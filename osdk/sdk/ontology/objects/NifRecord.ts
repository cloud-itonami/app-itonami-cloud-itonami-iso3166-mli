import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RccmEntity } from './RccmEntity.js';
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

export namespace NifRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isFlagshipRisk'
    | 'linkedEntityId'
    | 'nifId'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationDate'
    | 'verificationStatus';

  export interface Links {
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
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'IsFlagshipRisk'
     */
    readonly isFlagshipRisk: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LinkedEntityId'
     */
    readonly linkedEntityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NifId'
     */
    readonly nifId: $PropType['string'];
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
    /**
     *   property status: active
     *
     *   display name: 'VerificationDate'
     */
    readonly verificationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerificationStatus'
     */
    readonly verificationStatus: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<NifRecord, NifRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NifRecord.Props = keyof NifRecord.Props,
  > = $Osdk.Instance<NifRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NifRecord.Props = keyof NifRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface NifRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'NifRecord';
  primaryKeyApiName: 'nifId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: NifRecord.ObjectSet;
    props: NifRecord.Props;
    linksType: NifRecord.Links;
    strictProps: NifRecord.StrictProps;
    requiredProps: 'nifId';
    apiName: 'NifRecord';
    description: 'A tax identification number (NIF) verification record issued by DGI (Direction Générale des Impôts) of Mali.';
    displayName: 'NIF Verification Record';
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
      parentEntity: $ObjectMetadata.Link<RccmEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'nifId';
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
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'IsFlagshipRisk'
       */
      isFlagshipRisk: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkedEntityId'
       */
      linkedEntityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NifId'
       */
      nifId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VerificationDate'
       */
      verificationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerificationStatus'
       */
      verificationStatus: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.NifRecord';
    status: 'ACTIVE';
    titleProperty: 'nifId';
    type: 'object';
    visibility: undefined;
  };
}

export const NifRecord = {
  type: 'object',
  apiName: 'NifRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'nifId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.NifRecord',
  },
} satisfies NifRecord & { internalDoNotUseMetadata: { rid: string } } as NifRecord;
