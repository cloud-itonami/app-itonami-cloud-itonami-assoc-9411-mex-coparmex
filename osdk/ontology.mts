import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objRegulatoryRule = defineObject({
  apiName: "RegulatoryRule",
  displayName: "Industry Rule",
  pluralDisplayName: "Industry Rules",
  description: "A self-regulatory rule or code of conduct published by COPARMEX for employers and professional members in the ISIC 9411 sector.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isEnforceable: bool(),
    obligationId: str(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberOrganization = defineObject({
  apiName: "MemberOrganization",
  displayName: "Member Organization",
  pluralDisplayName: "Member Organizations",
  description: "An employer or professional organization that holds membership in COPARMEX.",
  primaryKeyPropertyApiName: "memberId",
  titlePropertyApiName: "memberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    memberId: str(),
    organizationName: str(),
    membershipTier: str(),
    registrationDate: ts(),
    annualDues: dbl(),
    isActive: bool(),
    enforcementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific obligation imposed on a member organization to adhere to a regulatory rule.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    obligationDescription: str(),
    deadline: ts(),
    complianceStatus: str(),
    penaltyAmount: dbl(),
    isVerified: bool(),
    memberId: str(),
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
  description: "An immutable audit record documenting a compliance event or rule change.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventTimestamp: ts(),
    eventType: str(),
    actorId: str(),
    hashSignature: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSectorClassification = defineObject({
  apiName: "SectorClassification",
  displayName: "Sector Classification",
  pluralDisplayName: "Sector Classifications",
  description: "An ISIC sector classification node used to categorize member organizations and rules.",
  primaryKeyPropertyApiName: "classificationId",
  titlePropertyApiName: "classificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    classificationId: str(),
    sectorName: str(),
    parentCode: str(),
    classificationLevel: int(),
    isActive: bool(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEnforcementAction = defineObject({
  apiName: "EnforcementAction",
  displayName: "Enforcement Action",
  pluralDisplayName: "Enforcement Actions",
  description: "An enforcement measure taken by COPARMEX against a member for non-compliance.",
  primaryKeyPropertyApiName: "enforcementId",
  titlePropertyApiName: "enforcementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    enforcementId: str(),
    actionType: str(),
    issuedDate: ts(),
    severityLevel: int(),
    isResolved: bool(),
    resolutionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberOrganizationHasObligation = defineLink({
  apiName: "memberOrganizationHasObligation",
  one: {
    object: objMemberOrganization,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "memberOrganization",
      displayName: "memberOrganization",
      pluralDisplayName: "memberOrganization",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const linkComplianceObligationReferencesRule = defineLink({
  apiName: "complianceObligationReferencesRule",
  one: {
    object: objComplianceObligation,
    metadata: {
      apiName: "referencingObligations",
      displayName: "referencingObligations",
      pluralDisplayName: "referencingObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "referencedRule",
      displayName: "referencedRule",
      pluralDisplayName: "referencedRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "obligationId",
});

export const linkRegulatoryRuleClassifiedBySector = defineLink({
  apiName: "regulatoryRuleClassifiedBySector",
  one: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "classifiedRules",
      displayName: "classifiedRules",
      pluralDisplayName: "classifiedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSectorClassification,
    metadata: {
      apiName: "classification",
      displayName: "classification",
      pluralDisplayName: "classification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkEnforcementActionTargetsMember = defineLink({
  apiName: "enforcementActionTargetsMember",
  one: {
    object: objEnforcementAction,
    metadata: {
      apiName: "enforcementActions",
      displayName: "enforcementActions",
      pluralDisplayName: "enforcementActions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberOrganization,
    metadata: {
      apiName: "targetMember",
      displayName: "targetMember",
      pluralDisplayName: "targetMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "enforcementId",
});

export const linkAuditLedgerEntryRecordsEvent = defineLink({
  apiName: "auditLedgerEntryRecordsEvent",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedEntries",
      displayName: "recordedEntries",
      pluralDisplayName: "recordedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryRule,
    metadata: {
      apiName: "recordedRule",
      displayName: "recordedRule",
      pluralDisplayName: "recordedRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const actionRegisterNewRule = defineCreateObjectAction({
  objectType: objRegulatoryRule,
  apiName: "register-new-rule",
  displayName: "Register New Rule",
  description: "Registers a new self-regulatory rule in the COPARMEX catalog with initial metadata and effective date.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnrollMemberOrganization = defineCreateObjectAction({
  objectType: objMemberOrganization,
  apiName: "enroll-member-organization",
  displayName: "Enroll Member Organization",
  description: "Enrolls a new employer or professional organization as a COPARMEX member and assigns a membership tier.",
  status: "active",
  parameterConfiguration: {
    memberId: reqStr(),
    organizationName: reqStr(),
    membershipTier: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignComplianceObligation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "assign-compliance-obligation",
  displayName: "Assign Compliance Obligation",
  description: "Creates a compliance obligation linking a member organization to a specific regulatory rule with a deadline.",
  status: "active",
  parameterConfiguration: {
    obligationId: reqStr(),
    obligationDescription: reqStr(),
    deadline: reqTs(),
    complianceStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable audit ledger entry documenting a compliance event or rule change.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    eventTimestamp: reqTs(),
    eventType: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueEnforcementAction = defineCreateObjectAction({
  objectType: objEnforcementAction,
  apiName: "issue-enforcement-action",
  displayName: "Issue Enforcement Action",
  description: "Issues an enforcement action against a member organization for non-compliance with a regulatory rule.",
  status: "active",
  parameterConfiguration: {
    enforcementId: reqStr(),
    actionType: reqStr(),
    issuedDate: reqTs(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateSectorClassification = defineCreateObjectAction({
  objectType: objSectorClassification,
  apiName: "update-sector-classification",
  displayName: "Update Sector Classification",
  description: "Updates or deactivates an ISIC sector classification node in the catalog hierarchy.",
  status: "active",
  parameterConfiguration: {
    classificationId: reqStr(),
    sectorName: reqStr(),
    parentCode: reqStr(),
    classificationLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
