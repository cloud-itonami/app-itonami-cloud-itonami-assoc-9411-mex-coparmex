export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-mex-coparmex" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mexcoparmexindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411MexCo" as const;
export const ONTOLOGY_DISPLAY_NAME = "COPARMEX Industry Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking COPARMEX (Confederación Patronal de la República Mexicana) industry self-regulatory rules, membership records, and compliance obligations under ISIC 9411." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mex-coparmex-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryRule": "ruleId",
  "MemberOrganization": "memberId",
  "ComplianceObligation": "obligationId",
  "AuditLedgerEntry": "entryId",
  "SectorClassification": "classificationId",
  "EnforcementAction": "enforcementId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-rule": {
    "objectType": "RegulatoryRule",
    "primaryKey": "ruleId"
  },
  "enroll-member-organization": {
    "objectType": "MemberOrganization",
    "primaryKey": "memberId"
  },
  "assign-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "obligationId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "issue-enforcement-action": {
    "objectType": "EnforcementAction",
    "primaryKey": "enforcementId"
  },
  "update-sector-classification": {
    "objectType": "SectorClassification",
    "primaryKey": "classificationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
