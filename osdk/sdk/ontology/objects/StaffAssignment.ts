import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CateringBooking } from './CateringBooking.js';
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

export namespace StaffAssignment {
  export type PropertyKeys =
    | 'assignmentId'
    | 'bookingId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'role'
    | 'shiftEnd'
    | 'shiftStart'
    | 'staffName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentBooking: $SingleLinkAccessor<CateringBooking>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssignmentId'
     */
    readonly assignmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BookingId'
     */
    readonly bookingId: $PropType['string'] | undefined;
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
     *   display name: 'Role'
     */
    readonly role: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShiftEnd'
     */
    readonly shiftEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShiftStart'
     */
    readonly shiftStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StaffName'
     */
    readonly staffName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<StaffAssignment, StaffAssignment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StaffAssignment.Props = keyof StaffAssignment.Props,
  > = $Osdk.Instance<StaffAssignment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StaffAssignment.Props = keyof StaffAssignment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StaffAssignment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StaffAssignment';
  primaryKeyApiName: 'assignmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StaffAssignment.ObjectSet;
    props: StaffAssignment.Props;
    linksType: StaffAssignment.Links;
    strictProps: StaffAssignment.StrictProps;
    requiredProps: 'assignmentId';
    apiName: 'StaffAssignment';
    description: 'A staff shift or role assignment linked to a catering booking for on-site service.';
    displayName: 'Staff Assignment';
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
      parentBooking: $ObjectMetadata.Link<CateringBooking, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'assignmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssignmentId'
       */
      assignmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BookingId'
       */
      bookingId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'Role'
       */
      role: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShiftEnd'
       */
      shiftEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShiftStart'
       */
      shiftStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StaffName'
       */
      staffName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.StaffAssignment';
    status: 'ACTIVE';
    titleProperty: 'assignmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const StaffAssignment = {
  type: 'object',
  apiName: 'StaffAssignment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'assignmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StaffAssignment',
  },
} satisfies StaffAssignment & { internalDoNotUseMetadata: { rid: string } } as StaffAssignment;
