export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ossekai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ossekai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ossekaiinformationarbitrage" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOssekai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ossekai Information-Arbitrage Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a non-profit religious-corp artificial-organism actor that eliminates information arbitrage and issues wellbecoming nudges via AT Protocol feed generation and mention dispatch." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ossekai-information-arbitrage-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OssekaiCell": "cellId",
  "LexiconRecord": "recordId",
  "AdherentMember": "memberId",
  "ArbitrageGapReport": "reportId",
  "WellbecomingAdvisory": "advisoryId",
  "CharterGate": "gateId"
} as const;
export const ACTION_BINDINGS = {
  "activate-ossekai-cell": {
    "objectType": "OssekaiCell",
    "primaryKey": "cellId"
  },
  "publish-arbitrage-report": {
    "objectType": "ArbitrageGapReport",
    "primaryKey": "reportId"
  },
  "issue-wellbecoming-nudge": {
    "objectType": "WellbecomingAdvisory",
    "primaryKey": "advisoryId"
  },
  "revoke-member-consent": {
    "objectType": "AdherentMember",
    "primaryKey": "memberId"
  },
  "evaluate-charter-gate": {
    "objectType": "CharterGate",
    "primaryKey": "gateId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
