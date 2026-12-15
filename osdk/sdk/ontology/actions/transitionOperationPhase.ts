import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace transitionOperationPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bookingId: {
      displayName: 'BookingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    checkpointId: {
      displayName: 'CheckpointId';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enteredAt: {
      displayName: 'EnteredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    exitedAt: {
      displayName: 'ExitedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isTerminal: {
      displayName: 'IsTerminal';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseName: {
      displayName: 'PhaseName';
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
  };

  /**
   * Advance the catering operation to the next phase in the StateGraph, respecting interrupt-before request-approval.
   */
  export interface Params {
    readonly bookingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly checkpointId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enteredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exitedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTerminal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phaseId: ActionParam.PrimitiveType<'string'>;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advance the catering operation to the next phase in the StateGraph, respecting interrupt-before request-approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: transitionOperationPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<transitionOperationPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advance the catering operation to the next phase in the StateGraph, respecting interrupt-before request-approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [bookingId]
 * @param {ActionParam.PrimitiveType<"string">} [checkpointId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} enteredAt
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} exitedAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isTerminal]
 * @param {ActionParam.PrimitiveType<"string">} phaseId
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface transitionOperationPhase extends ActionDefinition<transitionOperationPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'transitionOperationPhase';
    description: 'Advance the catering operation to the next phase in the StateGraph, respecting interrupt-before request-approval.';
    displayName: 'Transition Operation Phase';
    modifiedEntities: {
      OperationPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: transitionOperationPhase.ParamsDefinition;
    rid: 'ri.action.transition-operation-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'transition-operation-phase';

    signatures: transitionOperationPhase.Signatures;
  };
  apiName: 'transitionOperationPhase';
  type: 'action';
  unsanitizedApiName: 'transition-operation-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const transitionOperationPhase: transitionOperationPhase = {
  apiName: 'transitionOperationPhase',
  type: 'action',
  unsanitizedApiName: 'transition-operation-phase',
  osdkMetadata: $osdkMetadata,
};
