export const REPO_FULL_NAME = "com-junkawasaki/rs-jsonnet" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-rs-jsonnet-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.rsjsonnetontology" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiRsJsonnet" as const;
export const ONTOLOGY_DISPLAY_NAME = "RS-Jsonnet Configuration Engine" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the rs-jsonnet pure-Rust Jsonnet implementation covering source artifacts, AST nodes, evaluation contexts, runtime managers, and test suites." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "rsJsonnetOntologyToRepositoryAnchor",
    "fromObject": "SourceArtifact",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "rsJsonnetOntologyToCanonicalParent",
    "fromObject": "SourceArtifact",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/rs-jsonnet-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SourceArtifact": "entityId",
  "AstNode": "entityId",
  "EvalContext": "entityId",
  "RuntimeManager": "entityId",
  "TestSuite": "entityId",
  "StdlibModule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-source-artifact": {
    "objectType": "SourceArtifact",
    "primaryKey": "entityId"
  },
  "promote-ast-node": {
    "objectType": "AstNode",
    "primaryKey": "entityId"
  },
  "activate-runtime-manager": {
    "objectType": "RuntimeManager",
    "primaryKey": "entityId"
  },
  "record-test-result": {
    "objectType": "TestSuite",
    "primaryKey": "entityId"
  },
  "link-stdlib-module": {
    "objectType": "StdlibModule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
