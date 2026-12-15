import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordDeliveryStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualTime: {
      displayName: 'ActualTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    bookingId: {
      displayName: 'BookingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryId: {
      displayName: 'DeliveryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deliveryType: {
      displayName: 'DeliveryType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    driverName: {
      displayName: 'DriverName';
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
    isOnTime: {
      displayName: 'IsOnTime';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scheduledTime: {
      displayName: 'ScheduledTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Update a delivery record with actual delivery time and on-time status.
   */
  export interface Params {
    readonly actualTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly bookingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryId: ActionParam.PrimitiveType<'string'>;

    readonly deliveryType: ActionParam.PrimitiveType<'string'>;

    readonly driverName?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOnTime?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scheduledTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update a delivery record with actual delivery time and on-time status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordDeliveryStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordDeliveryStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update a delivery record with actual delivery time and on-time status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} actualTime
 * @param {ActionParam.PrimitiveType<"string">} [bookingId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deliveryId
 * @param {ActionParam.PrimitiveType<"string">} deliveryType
 * @param {ActionParam.PrimitiveType<"string">} [driverName]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnTime]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledTime
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordDeliveryStatus extends ActionDefinition<recordDeliveryStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordDeliveryStatus';
    description: 'Update a delivery record with actual delivery time and on-time status.';
    displayName: 'Record Delivery Status';
    modifiedEntities: {
      DeliveryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordDeliveryStatus.ParamsDefinition;
    rid: 'ri.action.record-delivery-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-delivery-status';

    signatures: recordDeliveryStatus.Signatures;
  };
  apiName: 'recordDeliveryStatus';
  type: 'action';
  unsanitizedApiName: 'record-delivery-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordDeliveryStatus: recordDeliveryStatus = {
  apiName: 'recordDeliveryStatus',
  type: 'action',
  unsanitizedApiName: 'record-delivery-status',
  osdkMetadata: $osdkMetadata,
};
