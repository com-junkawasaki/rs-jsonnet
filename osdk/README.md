<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/rs-jsonnet — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-rs-jsonnet-v1`
- **Display Name**: RS-Jsonnet Configuration Engine
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `rsJsonnetOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `rsJsonnetOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SourceArtifact` (PK: `entityId`) — A file or module within the rs-jsonnet repository that contributes to the crate's functionality.
- `AstNode` (PK: `entityId`) — An abstract syntax tree node produced by the parser for a Jsonnet source file.
- `EvalContext` (PK: `entityId`) — Runtime state maintained during Jsonnet evaluation including variable bindings and external variables.
- `RuntimeManager` (PK: `entityId`) — Top-level runtime orchestrator that manages database connections, external function calls, and evaluation lifecycles.
- `TestSuite` (PK: `entityId`) — A collection of Jsonnet test files used to validate parser, evaluator, and stdlib correctness.
- `StdlibModule` (PK: `entityId`) — A built-in or external Jsonnet standard library module such as google_stdlib or the internal stdlib.
