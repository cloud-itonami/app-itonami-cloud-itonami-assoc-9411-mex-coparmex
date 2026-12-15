import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComplianceObligation } from './ComplianceObligation.js';
import type { EnforcementAction } from './EnforcementAction.js';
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

export namespace MemberOrganization {
  export type PropertyKeys =
    | 'annualDues'
    | 'createdAt'
    | 'egressPermitted'
    | 'enforcementId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'memberId'
    | 'membershipTier'
    | 'organizationName'
    | 'registrationDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly obligations: ComplianceObligation.ObjectSet;
    readonly targetMember: $SingleLinkAccessor<EnforcementAction>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnnualDues'
     */
    readonly annualDues: $PropType['double'] | undefined;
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
     *   display name: 'EnforcementId'
     */
    readonly enforcementId: $PropType['string'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberId'
     */
    readonly memberId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MembershipTier'
     */
    readonly membershipTier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrganizationName'
     */
    readonly organizationName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationDate'
     */
    readonly registrationDate: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MemberOrganization, MemberOrganization.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MemberOrganization.Props = keyof MemberOrganization.Props,
  > = $Osdk.Instance<MemberOrganization, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MemberOrganization.Props = keyof MemberOrganization.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MemberOrganization extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MemberOrganization';
  primaryKeyApiName: 'memberId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MemberOrganization.ObjectSet;
    props: MemberOrganization.Props;
    linksType: MemberOrganization.Links;
    strictProps: MemberOrganization.StrictProps;
    requiredProps: 'memberId';
    apiName: 'MemberOrganization';
    description: 'An employer or professional organization that holds membership in COPARMEX.';
    displayName: 'Member Organization';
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
      obligations: $ObjectMetadata.Link<ComplianceObligation, true>;
      targetMember: $ObjectMetadata.Link<EnforcementAction, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'memberId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnnualDues'
       */
      annualDues: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'EnforcementId'
       */
      enforcementId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberId'
       */
      memberId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MembershipTier'
       */
      membershipTier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrganizationName'
       */
      organizationName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationDate'
       */
      registrationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.MemberOrganization';
    status: 'ACTIVE';
    titleProperty: 'memberId';
    type: 'object';
    visibility: undefined;
  };
}

export const MemberOrganization = {
  type: 'object',
  apiName: 'MemberOrganization',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'memberId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MemberOrganization',
  },
} satisfies MemberOrganization & { internalDoNotUseMetadata: { rid: string } } as MemberOrganization;
