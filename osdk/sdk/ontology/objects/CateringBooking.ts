import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DeliveryRecord } from './DeliveryRecord.js';
import type { StaffAssignment } from './StaffAssignment.js';
import type { GovernanceDecision } from './GovernanceDecision.js';
import type { OperationPhase } from './OperationPhase.js';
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

export namespace CateringBooking {
  export type PropertyKeys =
    | 'bookingId'
    | 'createdAt'
    | 'egressPermitted'
    | 'eventDate'
    | 'eventName'
    | 'executionMode'
    | 'governanceStatus'
    | 'guestCount'
    | 'isApproved'
    | 'status'
    | 'totalCost'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly deliveries: DeliveryRecord.ObjectSet;
    readonly governanceDecisions: GovernanceDecision.ObjectSet;
    readonly phases: OperationPhase.ObjectSet;
    readonly staffAssignments: StaffAssignment.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BookingId'
     */
    readonly bookingId: $PropType['string'];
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
     *   display name: 'EventDate'
     */
    readonly eventDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EventName'
     */
    readonly eventName: $PropType['string'] | undefined;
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
     *   display name: 'GuestCount'
     */
    readonly guestCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsApproved'
     */
    readonly isApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalCost'
     */
    readonly totalCost: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CateringBooking, CateringBooking.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CateringBooking.Props = keyof CateringBooking.Props,
  > = $Osdk.Instance<CateringBooking, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CateringBooking.Props = keyof CateringBooking.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CateringBooking extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CateringBooking';
  primaryKeyApiName: 'bookingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CateringBooking.ObjectSet;
    props: CateringBooking.Props;
    linksType: CateringBooking.Links;
    strictProps: CateringBooking.StrictProps;
    requiredProps: 'bookingId';
    apiName: 'CateringBooking';
    description: 'An event catering booking record that tracks the full lifecycle from intake through scheduling, delivery, and closure.';
    displayName: 'Catering Booking';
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
      deliveries: $ObjectMetadata.Link<DeliveryRecord, true>;
      governanceDecisions: $ObjectMetadata.Link<GovernanceDecision, true>;
      phases: $ObjectMetadata.Link<OperationPhase, true>;
      staffAssignments: $ObjectMetadata.Link<StaffAssignment, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bookingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BookingId'
       */
      bookingId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'EventDate'
       */
      eventDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EventName'
       */
      eventName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GuestCount'
       */
      guestCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsApproved'
       */
      isApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalCost'
       */
      totalCost: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.CateringBooking';
    status: 'ACTIVE';
    titleProperty: 'bookingId';
    type: 'object';
    visibility: undefined;
  };
}

export const CateringBooking = {
  type: 'object',
  apiName: 'CateringBooking',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bookingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CateringBooking',
  },
} satisfies CateringBooking & { internalDoNotUseMetadata: { rid: string } } as CateringBooking;
