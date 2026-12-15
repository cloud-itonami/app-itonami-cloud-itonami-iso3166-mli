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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-mli under ADR-2608130100 and ADR-0093.",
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

export const objRccmEntity = defineObject({
  apiName: "RccmEntity",
  displayName: "RCCM Entity",
  pluralDisplayName: "RCCM Entitys",
  description: "A commercial and legal entity registered under Mali's RCCM (Registre du Commerce et du Crédit Mobilier) at OHADA headquarters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    registrationDate: ts(),
    entityStatus: str(),
    jurisdictionCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNifRecord = defineObject({
  apiName: "NifRecord",
  displayName: "NIF Verification Record",
  pluralDisplayName: "NIF Verification Records",
  description: "A tax identification number (NIF) verification record issued by DGI (Direction Générale des Impôts) of Mali.",
  primaryKeyPropertyApiName: "nifId",
  titlePropertyApiName: "nifId",
  implementsInterfaces: interfaceMapping,
  properties: {
    nifId: str(),
    linkedEntityId: str(),
    verificationStatus: str(),
    verificationDate: ts(),
    isFlagshipRisk: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSpecBasisCatalogEntry = defineObject({
  apiName: "SpecBasisCatalogEntry",
  displayName: "Spec-Basis Catalog Entry",
  pluralDisplayName: "Spec-Basis Catalog Entrys",
  description: "A verified regulatory specification entry grounded in ARMDS, DGMP-DSP, RCCM-OHADA, or NIF-DGI government sources.",
  primaryKeyPropertyApiName: "catalogEntryId",
  titlePropertyApiName: "catalogEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    catalogEntryId: str(),
    sourceAuthority: str(),
    regulationCode: str(),
    effectiveDate: ts(),
    isVerified: bool(),
    checkResultId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFilingDraft = defineObject({
  apiName: "FilingDraft",
  displayName: "Filing Draft",
  pluralDisplayName: "Filing Drafts",
  description: "A draft market-entry filing record constructed by the registry module before submission.",
  primaryKeyPropertyApiName: "draftId",
  titlePropertyApiName: "draftId",
  implementsInterfaces: interfaceMapping,
  properties: {
    draftId: str(),
    linkedEntityId: str(),
    engagementFeeAmount: dbl(),
    draftTimestamp: ts(),
    isDoubleDraft: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorCheckResult = defineObject({
  apiName: "GovernorCheckResult",
  displayName: "Governor Check Result",
  pluralDisplayName: "Governor Check Results",
  description: "The outcome of one of the 7 hard compliance checks executed by the Market-Entry Compliance Governor.",
  primaryKeyPropertyApiName: "checkResultId",
  titlePropertyApiName: "checkResultId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkResultId: str(),
    checkPriority: int(),
    checkName: str(),
    passed: bool(),
    evaluationTimestamp: ts(),
    draftId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only audit record in the langchain-store-backed DatomicStore ledger.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actionType: str(),
    actorId: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    draftId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEntityHasNifRecord = defineLink({
  apiName: "entityHasNifRecord",
  one: {
    object: objRccmEntity,
    metadata: {
      apiName: "nifRecords",
      displayName: "nifRecords",
      pluralDisplayName: "nifRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNifRecord,
    metadata: {
      apiName: "parentEntity",
      displayName: "parentEntity",
      pluralDisplayName: "parentEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEntityHasFilingDraft = defineLink({
  apiName: "entityHasFilingDraft",
  one: {
    object: objRccmEntity,
    metadata: {
      apiName: "filingDrafts",
      displayName: "filingDrafts",
      pluralDisplayName: "filingDrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingDraft,
    metadata: {
      apiName: "parentEntity",
      displayName: "parentEntity",
      pluralDisplayName: "parentEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFilingDraftEvaluatedByGovernor = defineLink({
  apiName: "filingDraftEvaluatedByGovernor",
  one: {
    object: objFilingDraft,
    metadata: {
      apiName: "checkResults",
      displayName: "checkResults",
      pluralDisplayName: "checkResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorCheckResult,
    metadata: {
      apiName: "evaluatedDraft",
      displayName: "evaluatedDraft",
      pluralDisplayName: "evaluatedDraft",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "draftId",
});

export const linkGovernorCheckReferencesSpecBasis = defineLink({
  apiName: "governorCheckReferencesSpecBasis",
  one: {
    object: objGovernorCheckResult,
    metadata: {
      apiName: "referencedSpecBasisEntries",
      displayName: "referencedSpecBasisEntries",
      pluralDisplayName: "referencedSpecBasisEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSpecBasisCatalogEntry,
    metadata: {
      apiName: "referencingCheckResult",
      displayName: "referencingCheckResult",
      pluralDisplayName: "referencingCheckResult",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkResultId",
});

export const linkActionRecordedInAuditLedger = defineLink({
  apiName: "actionRecordedInAuditLedger",
  one: {
    object: objFilingDraft,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceFilingDraft",
      displayName: "sourceFilingDraft",
      pluralDisplayName: "sourceFilingDraft",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "draftId",
});

export const actionRegisterRccmEntity = defineCreateObjectAction({
  objectType: objRccmEntity,
  apiName: "register-rccm-entity",
  displayName: "Register RCCM Entity",
  description: "Create a new RCCM entity record from verified OHADA registration data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    registrationDate: reqTs(),
    entityStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyNifRecord = defineCreateObjectAction({
  objectType: objNifRecord,
  apiName: "verify-nif-record",
  displayName: "Verify NIF Record",
  description: "Run a DGI verification check on an NIF record and update its verification status.",
  status: "active",
  parameterConfiguration: {
    nifId: reqStr(),
    linkedEntityId: reqStr(),
    verificationStatus: reqStr(),
    verificationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitFilingDraft = defineCreateObjectAction({
  objectType: objFilingDraft,
  apiName: "submit-filing-draft",
  displayName: "Submit Filing Draft",
  description: "Transition a filing draft from draft state to submitted, triggering Governor evaluation.",
  status: "active",
  parameterConfiguration: {
    draftId: reqStr(),
    linkedEntityId: reqStr(),
    engagementFeeAmount: reqDbl(),
    draftTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateGovernorChecks = defineCreateObjectAction({
  objectType: objGovernorCheckResult,
  apiName: "evaluate-governor-checks",
  displayName: "Evaluate Governor Checks",
  description: "Execute the 7 hard compliance checks in priority order against a submitted filing draft.",
  status: "active",
  parameterConfiguration: {
    checkResultId: reqStr(),
    checkPriority: reqInt(),
    checkName: reqStr(),
    passed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append an immutable entry to the append-only audit ledger via langchain-store.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
