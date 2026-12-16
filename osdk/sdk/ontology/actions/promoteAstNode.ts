import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteAstNode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hasChildren: {
      displayName: 'HasChildren';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    nodeKind: {
      displayName: 'NodeKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceSpanEnd: {
      displayName: 'SourceSpanEnd';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sourceSpanStart: {
      displayName: 'SourceSpanStart';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Promote a parsed AST node to a first-class ontology entity for lineage tracking.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasChildren?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly nodeKind: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceSpanEnd: ActionParam.PrimitiveType<'integer'>;

    readonly sourceSpanStart: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promote a parsed AST node to a first-class ontology entity for lineage tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteAstNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteAstNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promote a parsed AST node to a first-class ontology entity for lineage tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasChildren]
 * @param {ActionParam.PrimitiveType<"string">} nodeKind
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} sourceSpanEnd
 * @param {ActionParam.PrimitiveType<"integer">} sourceSpanStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteAstNode extends ActionDefinition<promoteAstNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteAstNode';
    description: 'Promote a parsed AST node to a first-class ontology entity for lineage tracking.';
    displayName: 'Promote AST Node';
    modifiedEntities: {
      AstNode: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteAstNode.ParamsDefinition;
    rid: 'ri.action.promote-ast-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-ast-node';

    signatures: promoteAstNode.Signatures;
  };
  apiName: 'promoteAstNode';
  type: 'action';
  unsanitizedApiName: 'promote-ast-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteAstNode: promoteAstNode = {
  apiName: 'promoteAstNode',
  type: 'action',
  unsanitizedApiName: 'promote-ast-node',
  osdkMetadata: $osdkMetadata,
};
