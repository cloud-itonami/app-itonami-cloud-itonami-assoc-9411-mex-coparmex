import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateSectorClassification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    classificationId: {
      displayName: 'ClassificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    classificationLevel: {
      displayName: 'ClassificationLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    parentCode: {
      displayName: 'ParentCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sectorName: {
      displayName: 'SectorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Updates or deactivates an ISIC sector classification node in the catalog hierarchy.
   */
  export interface Params {
    readonly classificationId: ActionParam.PrimitiveType<'string'>;

    readonly classificationLevel: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly parentCode: ActionParam.PrimitiveType<'string'>;

    readonly ruleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sectorName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates or deactivates an ISIC sector classification node in the catalog hierarchy.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateSectorClassification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateSectorClassification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates or deactivates an ISIC sector classification node in the catalog hierarchy.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} classificationId
 * @param {ActionParam.PrimitiveType<"integer">} classificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} parentCode
 * @param {ActionParam.PrimitiveType<"string">} [ruleId]
 * @param {ActionParam.PrimitiveType<"string">} sectorName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateSectorClassification extends ActionDefinition<updateSectorClassification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateSectorClassification';
    description: 'Updates or deactivates an ISIC sector classification node in the catalog hierarchy.';
    displayName: 'Update Sector Classification';
    modifiedEntities: {
      SectorClassification: {
        created: true;
        modified: false;
      };
    };
    parameters: updateSectorClassification.ParamsDefinition;
    rid: 'ri.action.update-sector-classification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-sector-classification';

    signatures: updateSectorClassification.Signatures;
  };
  apiName: 'updateSectorClassification';
  type: 'action';
  unsanitizedApiName: 'update-sector-classification';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateSectorClassification: updateSectorClassification = {
  apiName: 'updateSectorClassification',
  type: 'action',
  unsanitizedApiName: 'update-sector-classification',
  osdkMetadata: $osdkMetadata,
};
