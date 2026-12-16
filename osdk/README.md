<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-ossekai — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-ossekai-v1`
- **Display Name**: Ossekai Information-Arbitrage Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `ossekaiInformationArbitrageToRepositoryAnchor` -> `gov.RepositoryAnchor`, `ossekaiInformationArbitrageToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AdherentMember` (PK: `entityId`) — A registered member of the Ossekai community who has consented to digest delivery and arbitrage monitoring.
- `OssekaiCell` (PK: `entityId`) — An autonomous computational cell within the Ossekai organism responsible for a specific mandate such as aggregation, arbitrage observation, or emergency advisory.
- `ArbitrageGapReport` (PK: `entityId`) — A published report identifying information-arbitrage gaps detected by the arbitrage_observer cell across source corpora.
- `WellbecomingAdvisory` (PK: `entityId`) — A wellbecoming-nudge advisory issued by the Ossekai organism to guide a member toward healthier information consumption patterns.
- `CharterGate` (PK: `entityId`) — A governance gate that evaluates whether an action or cell activation conforms to the Ossekai charter and ADR constraints.
- `LexiconRecord` (PK: `entityId`) — A structured lexicon record conforming to the Ossekai lexicon projection schema, used for cross-actor data exchange.
