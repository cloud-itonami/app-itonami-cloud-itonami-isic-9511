export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9511" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-951-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ictrepair9511" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9511" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community ICT Equipment Repair" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 9511 community ICT equipment repair covering intake, diagnosis, regulatory assessment, repair execution, safety screening, and device return." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ict-repair-9511-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RepairIntake": "intakeId",
  "DiagnosticAssessment": "diagnosticId",
  "RegulatoryAssessment": "regulatoryId",
  "RepairOperation": "operationId",
  "SafetyScreening": "screeningId",
  "DeviceReturn": "returnId"
} as const;
export const ACTION_BINDINGS = {
  "register-repair-intake": {
    "objectType": "RepairIntake",
    "primaryKey": "intakeId"
  },
  "complete-diagnostic-assessment": {
    "objectType": "DiagnosticAssessment",
    "primaryKey": "diagnosticId"
  },
  "perform-regulatory-screening": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "regulatoryId"
  },
  "execute-repair-operation": {
    "objectType": "RepairOperation",
    "primaryKey": "operationId"
  },
  "conduct-safety-screening": {
    "objectType": "SafetyScreening",
    "primaryKey": "screeningId"
  },
  "finalize-device-return": {
    "objectType": "DeviceReturn",
    "primaryKey": "returnId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
