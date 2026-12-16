import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSourceArtifact = defineObject({
  apiName: "SourceArtifact",
  displayName: "Source Artifact",
  pluralDisplayName: "Source Artifacts",
  description: "A file or module within the rs-jsonnet repository that contributes to the crate's functionality.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    language: str(),
    isGenerated: bool(),
    lastModified: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAstNode = defineObject({
  apiName: "AstNode",
  displayName: "AST Node",
  pluralDisplayName: "AST Nodes",
  description: "An abstract syntax tree node produced by the parser for a Jsonnet source file.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeKind: str(),
    sourceSpanStart: int(),
    sourceSpanEnd: int(),
    hasChildren: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvalContext = defineObject({
  apiName: "EvalContext",
  displayName: "Evaluation Context",
  pluralDisplayName: "Evaluation Contexts",
  description: "Runtime state maintained during Jsonnet evaluation including variable bindings and external variables.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contextId: str(),
    externalVarCount: int(),
    isPure: bool(),
    startedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRuntimeManager = defineObject({
  apiName: "RuntimeManager",
  displayName: "Runtime Manager",
  pluralDisplayName: "Runtime Managers",
  description: "Top-level runtime orchestrator that manages database connections, external function calls, and evaluation lifecycles.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    managerId: str(),
    dbBackend: str(),
    externalCallTimeoutMs: int(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTestSuite = defineObject({
  apiName: "TestSuite",
  displayName: "Test Suite",
  pluralDisplayName: "Test Suites",
  description: "A collection of Jsonnet test files used to validate parser, evaluator, and stdlib correctness.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    suitePath: str(),
    totalTestCount: int(),
    passingTestCount: int(),
    coverageRatio: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStdlibModule = defineObject({
  apiName: "StdlibModule",
  displayName: "Standard Library Module",
  pluralDisplayName: "Standard Library Modules",
  description: "A built-in or external Jsonnet standard library module such as google_stdlib or the internal stdlib.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    moduleName: str(),
    functionCount: int(),
    isGoogleCompatible: bool(),
    sourceLanguage: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourceContainsAstNode = defineLink({
  apiName: "sourceContainsAstNode",
  one: {
    object: objSourceArtifact,
    metadata: {
      apiName: "astNodes",
      displayName: "astNodes",
      pluralDisplayName: "astNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAstNode,
    metadata: {
      apiName: "sourceArtifact",
      displayName: "sourceArtifact",
      pluralDisplayName: "sourceArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvalContextUsesRuntime = defineLink({
  apiName: "evalContextUsesRuntime",
  one: {
    object: objEvalContext,
    metadata: {
      apiName: "runtimeManagers",
      displayName: "runtimeManagers",
      pluralDisplayName: "runtimeManagers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRuntimeManager,
    metadata: {
      apiName: "evalContext",
      displayName: "evalContext",
      pluralDisplayName: "evalContext",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTestSuiteValidatesSource = defineLink({
  apiName: "testSuiteValidatesSource",
  one: {
    object: objTestSuite,
    metadata: {
      apiName: "validatedSources",
      displayName: "validatedSources",
      pluralDisplayName: "validatedSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceArtifact,
    metadata: {
      apiName: "testSuite",
      displayName: "testSuite",
      pluralDisplayName: "testSuite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStdlibModuleProvidesContext = defineLink({
  apiName: "stdlibModuleProvidesContext",
  one: {
    object: objStdlibModule,
    metadata: {
      apiName: "providedContexts",
      displayName: "providedContexts",
      pluralDisplayName: "providedContexts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvalContext,
    metadata: {
      apiName: "stdlibModule",
      displayName: "stdlibModule",
      pluralDisplayName: "stdlibModule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuntimeManagesEvalContext = defineLink({
  apiName: "runtimeManagesEvalContext",
  one: {
    object: objRuntimeManager,
    metadata: {
      apiName: "managedContexts",
      displayName: "managedContexts",
      pluralDisplayName: "managedContexts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvalContext,
    metadata: {
      apiName: "runtimeManager",
      displayName: "runtimeManager",
      pluralDisplayName: "runtimeManager",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "rsJsonnetOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "rsJsonnetOntologyGovernedRecords",
      displayName: "rsJsonnetOntologyGovernedRecords",
      pluralDisplayName: "rsJsonnetOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceArtifact,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "rsJsonnetOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "rsJsonnetOntologyDomainItems",
      displayName: "rsJsonnetOntologyDomainItems",
      pluralDisplayName: "rsJsonnetOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceArtifact,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterSourceArtifact = defineCreateObjectAction({
  objectType: objSourceArtifact,
  apiName: "register-source-artifact",
  displayName: "Register Source Artifact",
  description: "Register a new file or module from the repository as a tracked source artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filePath: reqStr(),
    language: reqStr(),
    isGenerated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteAstNode = defineCreateObjectAction({
  objectType: objAstNode,
  apiName: "promote-ast-node",
  displayName: "Promote AST Node",
  description: "Promote a parsed AST node to a first-class ontology entity for lineage tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeKind: reqStr(),
    sourceSpanStart: reqInt(),
    sourceSpanEnd: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateRuntimeManager = defineCreateObjectAction({
  objectType: objRuntimeManager,
  apiName: "activate-runtime-manager",
  displayName: "Activate Runtime Manager",
  description: "Mark a runtime manager instance as active and ready to service evaluation requests.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    managerId: reqStr(),
    dbBackend: reqStr(),
    externalCallTimeoutMs: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordTestResult = defineCreateObjectAction({
  objectType: objTestSuite,
  apiName: "record-test-result",
  displayName: "Record Test Result",
  description: "Update the pass/fail counts and coverage ratio for a test suite after a CI run.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    suitePath: reqStr(),
    totalTestCount: reqInt(),
    passingTestCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLinkStdlibModule = defineCreateObjectAction({
  objectType: objStdlibModule,
  apiName: "link-stdlib-module",
  displayName: "Link Standard Library Module",
  description: "Associate a standard library module with an evaluation context for dependency resolution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    moduleName: reqStr(),
    functionCount: reqInt(),
    isGoogleCompatible: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
