export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-562" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-562-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cateringopscoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic562" as const;
export const ONTOLOGY_DISPLAY_NAME = "Event Catering Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC-562 event catering back-office coordination covering booking lifecycle, delivery tracking, staff scheduling, and governance decisions with append-only audit ledger." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/catering-ops-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CateringBooking": "bookingId",
  "DeliveryRecord": "deliveryId",
  "StaffAssignment": "assignmentId",
  "GovernanceDecision": "decisionId",
  "AuditLedgerEntry": "ledgerEntryId",
  "OperationPhase": "phaseId"
} as const;
export const ACTION_BINDINGS = {
  "create-catering-booking": {
    "objectType": "CateringBooking",
    "primaryKey": "bookingId"
  },
  "approve-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "record-delivery-status": {
    "objectType": "DeliveryRecord",
    "primaryKey": "deliveryId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "transition-operation-phase": {
    "objectType": "OperationPhase",
    "primaryKey": "phaseId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
