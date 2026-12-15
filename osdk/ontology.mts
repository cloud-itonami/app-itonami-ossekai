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
  description: "Common governed interface for cloud-itonami/app-itonami-ossekai under ADR-2608130100 and ADR-0093.",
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

export const objOssekaiCell = defineObject({
  apiName: "OssekaiCell",
  displayName: "Ossekai Cell",
  pluralDisplayName: "Ossekai Cells",
  description: "A computational cell within the ossekai organism responsible for a specific mandate function such as aggregation, observation, or dispatch.",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    cellName: str(),
    cellMode: str(),
    isActive: bool(),
    lastActivation: ts(),
    gateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLexiconRecord = defineObject({
  apiName: "LexiconRecord",
  displayName: "Lexicon Record",
  pluralDisplayName: "Lexicon Records",
  description: "A structured data record conforming to an AT Protocol lexicon schema, used for feed posts, attestations, and reports.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    lexiconName: str(),
    schemaVersion: str(),
    payloadHash: str(),
    cellId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdherentMember = defineObject({
  apiName: "AdherentMember",
  displayName: "Adherent Member",
  pluralDisplayName: "Adherent Members",
  description: "An opted-in SBT (Soulbound Token) member who receives wellbecoming nudges and digest subscriptions.",
  primaryKeyPropertyApiName: "memberId",
  titlePropertyApiName: "memberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    memberId: str(),
    displayName: str(),
    sbtTokenId: str(),
    consentStatus: str(),
    joinedAt: ts(),
    recordId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArbitrageGapReport = defineObject({
  apiName: "ArbitrageGapReport",
  displayName: "Arbitrage Gap Report",
  pluralDisplayName: "Arbitrage Gap Reports",
  description: "An analytical report identifying information asymmetries and arbitrage opportunities within the commons domain.",
  primaryKeyPropertyApiName: "reportId",
  titlePropertyApiName: "reportId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reportId: str(),
    gapSeverity: str(),
    affectedSources: int(),
    estimatedImpact: dbl(),
    generatedAt: ts(),
    cellId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWellbecomingAdvisory = defineObject({
  apiName: "WellbecomingAdvisory",
  displayName: "Wellbecoming Advisory",
  pluralDisplayName: "Wellbecoming Advisorys",
  description: "A proactive caring notification issued to opted-in members promoting wellbecoming and emergency guidance.",
  primaryKeyPropertyApiName: "advisoryId",
  titlePropertyApiName: "advisoryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    advisoryId: str(),
    advisoryType: str(),
    urgencyLevel: str(),
    deliveryChannel: str(),
    issuedAt: ts(),
    memberId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCharterGate = defineObject({
  apiName: "CharterGate",
  displayName: "Charter Gate",
  pluralDisplayName: "Charter Gates",
  description: "A governance gate derived from the organizational charter that validates actions against constitutional constraints.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateName: str(),
    constraintType: str(),
    isEnforced: bool(),
    lastEvaluated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCellProducesLexicon = defineLink({
  apiName: "cellProducesLexicon",
  one: {
    object: objOssekaiCell,
    metadata: {
      apiName: "producedRecords",
      displayName: "producedRecords",
      pluralDisplayName: "producedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLexiconRecord,
    metadata: {
      apiName: "producingCell",
      displayName: "producingCell",
      pluralDisplayName: "producingCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellId",
});

export const linkMemberReceivesAdvisory = defineLink({
  apiName: "memberReceivesAdvisory",
  one: {
    object: objAdherentMember,
    metadata: {
      apiName: "receivedAdvisories",
      displayName: "receivedAdvisories",
      pluralDisplayName: "receivedAdvisories",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWellbecomingAdvisory,
    metadata: {
      apiName: "recipientMember",
      displayName: "recipientMember",
      pluralDisplayName: "recipientMember",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const linkCellGeneratesReport = defineLink({
  apiName: "cellGeneratesReport",
  one: {
    object: objOssekaiCell,
    metadata: {
      apiName: "generatedReports",
      displayName: "generatedReports",
      pluralDisplayName: "generatedReports",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArbitrageGapReport,
    metadata: {
      apiName: "generatingCell",
      displayName: "generatingCell",
      pluralDisplayName: "generatingCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellId",
});

export const linkCharterGateConstrainsCell = defineLink({
  apiName: "charterGateConstrainsCell",
  one: {
    object: objCharterGate,
    metadata: {
      apiName: "constrainedCells",
      displayName: "constrainedCells",
      pluralDisplayName: "constrainedCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOssekaiCell,
    metadata: {
      apiName: "governingGate",
      displayName: "governingGate",
      pluralDisplayName: "governingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const linkLexiconRecordSubscribesMember = defineLink({
  apiName: "lexiconRecordSubscribesMember",
  one: {
    object: objLexiconRecord,
    metadata: {
      apiName: "subscribedMembers",
      displayName: "subscribedMembers",
      pluralDisplayName: "subscribedMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdherentMember,
    metadata: {
      apiName: "subscribingRecord",
      displayName: "subscribingRecord",
      pluralDisplayName: "subscribingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recordId",
});

export const actionActivateOssekaiCell = defineCreateObjectAction({
  objectType: objOssekaiCell,
  apiName: "activate-ossekai-cell",
  displayName: "Activate Ossekai Cell",
  description: "Activates a specific cell within the ossekai organism, setting it to operational mode and recording the activation timestamp.",
  status: "active",
  parameterConfiguration: {
    cellId: reqStr(),
    cellName: reqStr(),
    cellMode: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishArbitrageReport = defineCreateObjectAction({
  objectType: objArbitrageGapReport,
  apiName: "publish-arbitrage-report",
  displayName: "Publish Arbitrage Gap Report",
  description: "Publishes a newly generated arbitrage gap report to the aggregate publication pipeline for AT Protocol feed distribution.",
  status: "active",
  parameterConfiguration: {
    reportId: reqStr(),
    gapSeverity: reqStr(),
    affectedSources: reqInt(),
    estimatedImpact: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueWellbecomingNudge = defineCreateObjectAction({
  objectType: objWellbecomingAdvisory,
  apiName: "issue-wellbecoming-nudge",
  displayName: "Issue Wellbecoming Nudge",
  description: "Issues a proactive wellbecoming advisory to opted-in adherent members via AT Protocol mention or custom feed generator.",
  status: "active",
  parameterConfiguration: {
    advisoryId: reqStr(),
    advisoryType: reqStr(),
    urgencyLevel: reqStr(),
    deliveryChannel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeMemberConsent = defineCreateObjectAction({
  objectType: objAdherentMember,
  apiName: "revoke-member-consent",
  displayName: "Revoke Member Consent",
  description: "Revokes the consent status of an adherent member, halting all nudge delivery and digest subscriptions.",
  status: "active",
  parameterConfiguration: {
    memberId: reqStr(),
    displayName: reqStr(),
    sbtTokenId: reqStr(),
    consentStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateCharterGate = defineCreateObjectAction({
  objectType: objCharterGate,
  apiName: "evaluate-charter-gate",
  displayName: "Evaluate Charter Gate",
  description: "Runs a charter gate evaluation against the current organism state to validate compliance with constitutional constraints.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateName: reqStr(),
    constraintType: reqStr(),
    isEnforced: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
