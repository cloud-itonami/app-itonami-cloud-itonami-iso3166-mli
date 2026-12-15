export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-mli" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mlimarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Mli" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mali Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Mali public-sector market-entry and procurement compliance, covering RCCM entity registration, NIF verification, spec-basis catalog, filing lifecycle, and the independent Governor audit l" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mli-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RccmEntity": "entityId",
  "NifRecord": "nifId",
  "SpecBasisCatalogEntry": "catalogEntryId",
  "FilingDraft": "draftId",
  "GovernorCheckResult": "checkResultId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-rccm-entity": {
    "objectType": "RccmEntity",
    "primaryKey": "entityId"
  },
  "verify-nif-record": {
    "objectType": "NifRecord",
    "primaryKey": "nifId"
  },
  "submit-filing-draft": {
    "objectType": "FilingDraft",
    "primaryKey": "draftId"
  },
  "evaluate-governor-checks": {
    "objectType": "GovernorCheckResult",
    "primaryKey": "checkResultId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
