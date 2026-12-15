import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9511 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRepairIntake = defineObject({
  apiName: "RepairIntake",
  displayName: "Repair Intake Record",
  pluralDisplayName: "Repair Intake Records",
  description: "Tracks a device submitted for community ICT repair, including owner identity, device details, and intake timestamp.",
  primaryKeyPropertyApiName: "intakeId",
  titlePropertyApiName: "intakeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    intakeId: str(),
    deviceBrand: str(),
    deviceModel: str(),
    deviceCategory: str(),
    ownerName: str(),
    ownerContact: str(),
    intakeTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDiagnosticAssessment = defineObject({
  apiName: "DiagnosticAssessment",
  displayName: "Diagnostic Assessment",
  pluralDisplayName: "Diagnostic Assessments",
  description: "Records the technical diagnosis of a repaired device including fault classification, severity, and recommended repair path.",
  primaryKeyPropertyApiName: "diagnosticId",
  titlePropertyApiName: "diagnosticId",
  implementsInterfaces: interfaceMapping,
  properties: {
    diagnosticId: str(),
    faultCode: str(),
    severityLevel: int(),
    estimatedHours: dbl(),
    partsRequired: str(),
    diagnosticTimestamp: ts(),
    diagnosticianId: str(),
    intakeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "Per-jurisdiction consumer-product-safety and media-sanitization regulatory evaluation for a repair job.",
  primaryKeyPropertyApiName: "regulatoryId",
  titlePropertyApiName: "regulatoryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    regulatoryId: str(),
    jurisdictionCode: str(),
    safetyScreeningResult: str(),
    mediaSanitizationRequired: bool(),
    assessmentTimestamp: ts(),
    complianceNotes: str(),
    diagnosticId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairOperation = defineObject({
  apiName: "RepairOperation",
  displayName: "Repair Operation",
  pluralDisplayName: "Repair Operations",
  description: "Executes the physical repair workflow for a diagnosed device, tracking phases, technician assignments, and completion status.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    currentPhase: str(),
    technicianId: str(),
    laborCost: dbl(),
    partsCost: dbl(),
    startedAt: ts(),
    completedAt: ts(),
    regulatoryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyScreening = defineObject({
  apiName: "SafetyScreening",
  displayName: "Post-Repair Safety Screening",
  pluralDisplayName: "Post-Repair Safety Screenings",
  description: "Records post-repair electrical safety, functional integrity, and media-sanitization screening results.",
  primaryKeyPropertyApiName: "screeningId",
  titlePropertyApiName: "screeningId",
  implementsInterfaces: interfaceMapping,
  properties: {
    screeningId: str(),
    electricalSafetyResult: str(),
    functionalIntegrityResult: str(),
    mediaSanitizationResult: str(),
    screeningTimestamp: ts(),
    screeningTechnicianId: str(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeviceReturn = defineObject({
  apiName: "DeviceReturn",
  displayName: "Device Return Record",
  pluralDisplayName: "Device Return Records",
  description: "Tracks the final return of a repaired device to its owner including handoff verification and post-return warranty.",
  primaryKeyPropertyApiName: "returnId",
  titlePropertyApiName: "returnId",
  implementsInterfaces: interfaceMapping,
  properties: {
    returnId: str(),
    handoffVerified: bool(),
    returnTimestamp: ts(),
    warrantyDays: int(),
    finalInvoiceAmount: dbl(),
    satisfactionScore: int(),
    screeningId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeHasDiagnostic = defineLink({
  apiName: "intakeHasDiagnostic",
  one: {
    object: objRepairIntake,
    metadata: {
      apiName: "diagnosticRecords",
      displayName: "diagnosticRecords",
      pluralDisplayName: "diagnosticRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDiagnosticAssessment,
    metadata: {
      apiName: "intakeRecord",
      displayName: "intakeRecord",
      pluralDisplayName: "intakeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "intakeId",
});

export const linkDiagnosticTriggersRegulatory = defineLink({
  apiName: "diagnosticTriggersRegulatory",
  one: {
    object: objDiagnosticAssessment,
    metadata: {
      apiName: "regulatoryRecords",
      displayName: "regulatoryRecords",
      pluralDisplayName: "regulatoryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "diagnosticRecord",
      displayName: "diagnosticRecord",
      pluralDisplayName: "diagnosticRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "diagnosticId",
});

export const linkRegulatoryAuthorizesOperation = defineLink({
  apiName: "regulatoryAuthorizesOperation",
  one: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "repairOperations",
      displayName: "repairOperations",
      pluralDisplayName: "repairOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairOperation,
    metadata: {
      apiName: "regulatoryRecord",
      displayName: "regulatoryRecord",
      pluralDisplayName: "regulatoryRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "regulatoryId",
});

export const linkOperationRequiresScreening = defineLink({
  apiName: "operationRequiresScreening",
  one: {
    object: objRepairOperation,
    metadata: {
      apiName: "screeningRecords",
      displayName: "screeningRecords",
      pluralDisplayName: "screeningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyScreening,
    metadata: {
      apiName: "repairOperation",
      displayName: "repairOperation",
      pluralDisplayName: "repairOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkScreeningEnablesReturn = defineLink({
  apiName: "screeningEnablesReturn",
  one: {
    object: objSafetyScreening,
    metadata: {
      apiName: "returnRecords",
      displayName: "returnRecords",
      pluralDisplayName: "returnRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeviceReturn,
    metadata: {
      apiName: "screeningRecord",
      displayName: "screeningRecord",
      pluralDisplayName: "screeningRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "screeningId",
});

export const actionRegisterRepairIntake = defineCreateObjectAction({
  objectType: objRepairIntake,
  apiName: "register-repair-intake",
  displayName: "Register Repair Intake",
  description: "Creates a new repair intake record when a device is submitted for community repair.",
  status: "active",
  parameterConfiguration: {
    intakeId: reqStr(),
    deviceBrand: reqStr(),
    deviceModel: reqStr(),
    deviceCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteDiagnosticAssessment = defineCreateObjectAction({
  objectType: objDiagnosticAssessment,
  apiName: "complete-diagnostic-assessment",
  displayName: "Complete Diagnostic Assessment",
  description: "Records the completed technical diagnosis including fault code, severity, and repair estimate.",
  status: "active",
  parameterConfiguration: {
    diagnosticId: reqStr(),
    faultCode: reqStr(),
    severityLevel: reqInt(),
    estimatedHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformRegulatoryScreening = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "perform-regulatory-screening",
  displayName: "Perform Regulatory Screening",
  description: "Executes jurisdiction-specific consumer-product-safety and media-sanitization regulatory evaluation.",
  status: "active",
  parameterConfiguration: {
    regulatoryId: reqStr(),
    jurisdictionCode: reqStr(),
    safetyScreeningResult: reqStr(),
    mediaSanitizationRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteRepairOperation = defineCreateObjectAction({
  objectType: objRepairOperation,
  apiName: "execute-repair-operation",
  displayName: "Execute Repair Operation",
  description: "Advances the repair workflow through phases and records technician labor and parts costs.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    currentPhase: reqStr(),
    technicianId: reqStr(),
    laborCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductSafetyScreening = defineCreateObjectAction({
  objectType: objSafetyScreening,
  apiName: "conduct-safety-screening",
  displayName: "Conduct Safety Screening",
  description: "Performs post-repair electrical safety, functional integrity, and media-sanitization checks.",
  status: "active",
  parameterConfiguration: {
    screeningId: reqStr(),
    electricalSafetyResult: reqStr(),
    functionalIntegrityResult: reqStr(),
    mediaSanitizationResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeDeviceReturn = defineCreateObjectAction({
  objectType: objDeviceReturn,
  apiName: "finalize-device-return",
  displayName: "Finalize Device Return",
  description: "Completes the identity-verified handoff of a repaired device back to its owner.",
  status: "active",
  parameterConfiguration: {
    returnId: reqStr(),
    handoffVerified: reqBool(),
    returnTimestamp: reqTs(),
    warrantyDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
