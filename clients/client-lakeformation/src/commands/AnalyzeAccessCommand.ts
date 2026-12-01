// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AnalyzeAccessRequest, AnalyzeAccessResponse } from "../models/models_0";
import { AnalyzeAccess$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AnalyzeAccessCommand}.
 */
export interface AnalyzeAccessCommandInput extends AnalyzeAccessRequest {}
/**
 * @public
 *
 * The output of {@link AnalyzeAccessCommand}.
 */
export interface AnalyzeAccessCommandOutput extends AnalyzeAccessResponse, __MetadataBearer {}

/**
 * <p>Returns the effective access of a principal on a resource, and the Lake Formation permissions and row-level security policies that contributed to it.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { LakeFormationClient, AnalyzeAccessCommand } from "@aws-sdk/client-lakeformation"; // ES Modules import
 * // const { LakeFormationClient, AnalyzeAccessCommand } = require("@aws-sdk/client-lakeformation"); // CommonJS import
 * // import type { LakeFormationClientConfig } from "@aws-sdk/client-lakeformation";
 * const config = {}; // type is LakeFormationClientConfig
 * const client = new LakeFormationClient(config);
 * const input = { // AnalyzeAccessRequest
 *   Principal: { // DataLakePrincipal
 *     DataLakePrincipalIdentifier: "STRING_VALUE",
 *   },
 *   Groups: [ // AnalyzeAccessGroupList
 *     "STRING_VALUE",
 *   ],
 *   ContextAttributes: [ // ContextAttributesList
 *     { // ContextAttribute
 *       Key: "STRING_VALUE",
 *       Value: "STRING_VALUE",
 *       ProviderType: "IAM" || "IDP",
 *     },
 *   ],
 *   Resource: { // Resource
 *     AnyResource: { // AnyResource
 *       CatalogId: "STRING_VALUE",
 *       ResourceType: "TABLE" || "ALL", // required
 *     },
 *     Catalog: { // CatalogResource
 *       Id: "STRING_VALUE",
 *     },
 *     Database: { // DatabaseResource
 *       CatalogId: "STRING_VALUE",
 *       Name: "STRING_VALUE", // required
 *     },
 *     Table: { // TableResource
 *       CatalogId: "STRING_VALUE",
 *       DatabaseName: "STRING_VALUE", // required
 *       Name: "STRING_VALUE",
 *       TableWildcard: {},
 *     },
 *     TableWithColumns: { // TableWithColumnsResource
 *       CatalogId: "STRING_VALUE",
 *       DatabaseName: "STRING_VALUE", // required
 *       Name: "STRING_VALUE", // required
 *       ColumnNames: [ // ColumnNames
 *         "STRING_VALUE",
 *       ],
 *       ColumnWildcard: { // ColumnWildcard
 *         ExcludedColumnNames: [
 *           "STRING_VALUE",
 *         ],
 *       },
 *     },
 *     DataLocation: { // DataLocationResource
 *       CatalogId: "STRING_VALUE",
 *       ResourceArn: "STRING_VALUE", // required
 *     },
 *     DataCellsFilter: { // DataCellsFilterResource
 *       TableCatalogId: "STRING_VALUE",
 *       DatabaseName: "STRING_VALUE",
 *       TableName: "STRING_VALUE",
 *       Name: "STRING_VALUE",
 *     },
 *     LFTag: { // LFTagKeyResource
 *       CatalogId: "STRING_VALUE",
 *       TagKey: "STRING_VALUE", // required
 *       TagValues: [ // TagValueList // required
 *         "STRING_VALUE",
 *       ],
 *     },
 *     LFTagPolicy: { // LFTagPolicyResource
 *       CatalogId: "STRING_VALUE",
 *       ResourceType: "DATABASE" || "TABLE", // required
 *       Expression: [ // Expression
 *         { // LFTag
 *           TagKey: "STRING_VALUE", // required
 *           TagValues: [ // required
 *             "STRING_VALUE",
 *           ],
 *         },
 *       ],
 *       ExpressionName: "STRING_VALUE",
 *     },
 *     LFTagExpression: { // LFTagExpressionResource
 *       CatalogId: "STRING_VALUE",
 *       Name: "STRING_VALUE", // required
 *     },
 *     RLSPolicy: { // RLSPolicyResource
 *       CatalogId: "STRING_VALUE",
 *       Name: "STRING_VALUE", // required
 *     },
 *     UserDefinedFunction: { // UserDefinedFunctionResource
 *       CatalogId: "STRING_VALUE",
 *       DatabaseName: "STRING_VALUE", // required
 *       Name: "STRING_VALUE",
 *       UserDefinedFunctionWildcard: {},
 *     },
 *   },
 * };
 * const command = new AnalyzeAccessCommand(input);
 * const response = await client.send(command);
 * // { // AnalyzeAccessResponse
 * //   AccessDecision: { // AccessDecision
 * //     Principal: { // DataLakePrincipal
 * //       DataLakePrincipalIdentifier: "STRING_VALUE",
 * //     },
 * //     AuthorizedActions: [ // PermissionList
 * //       "ALL" || "SELECT" || "ALTER" || "DROP" || "DELETE" || "INSERT" || "DESCRIBE" || "CREATE_DATABASE" || "CREATE_TABLE" || "DATA_LOCATION_ACCESS" || "CREATE_LF_TAG" || "ASSOCIATE" || "GRANT_WITH_LF_TAG_EXPRESSION" || "CREATE_LF_TAG_EXPRESSION" || "CREATE_CATALOG" || "SUPER_USER" || "EXECUTE",
 * //     ],
 * //     SelectActionDetails: { // SelectActionDetails
 * //       AuthorizedColumns: [ // ColumnNames
 * //         "STRING_VALUE",
 * //       ],
 * //       RowFilter: { // RowFilter
 * //         FilterExpression: "STRING_VALUE",
 * //         AllRowsWildcard: {},
 * //       },
 * //       CellFilters: [ // CellFilters
 * //         { // CellFilter
 * //           ColumnName: "STRING_VALUE",
 * //           RowFilterExpression: "STRING_VALUE",
 * //         },
 * //       ],
 * //     },
 * //     ContributingGrants: [ // AccessContributionList
 * //       { // AccessContribution
 * //         Principal: {
 * //           DataLakePrincipalIdentifier: "STRING_VALUE",
 * //         },
 * //         Resource: { // Resource
 * //           AnyResource: { // AnyResource
 * //             CatalogId: "STRING_VALUE",
 * //             ResourceType: "TABLE" || "ALL", // required
 * //           },
 * //           Catalog: { // CatalogResource
 * //             Id: "STRING_VALUE",
 * //           },
 * //           Database: { // DatabaseResource
 * //             CatalogId: "STRING_VALUE",
 * //             Name: "STRING_VALUE", // required
 * //           },
 * //           Table: { // TableResource
 * //             CatalogId: "STRING_VALUE",
 * //             DatabaseName: "STRING_VALUE", // required
 * //             Name: "STRING_VALUE",
 * //             TableWildcard: {},
 * //           },
 * //           TableWithColumns: { // TableWithColumnsResource
 * //             CatalogId: "STRING_VALUE",
 * //             DatabaseName: "STRING_VALUE", // required
 * //             Name: "STRING_VALUE", // required
 * //             ColumnNames: [
 * //               "STRING_VALUE",
 * //             ],
 * //             ColumnWildcard: { // ColumnWildcard
 * //               ExcludedColumnNames: "<ColumnNames>",
 * //             },
 * //           },
 * //           DataLocation: { // DataLocationResource
 * //             CatalogId: "STRING_VALUE",
 * //             ResourceArn: "STRING_VALUE", // required
 * //           },
 * //           DataCellsFilter: { // DataCellsFilterResource
 * //             TableCatalogId: "STRING_VALUE",
 * //             DatabaseName: "STRING_VALUE",
 * //             TableName: "STRING_VALUE",
 * //             Name: "STRING_VALUE",
 * //           },
 * //           LFTag: { // LFTagKeyResource
 * //             CatalogId: "STRING_VALUE",
 * //             TagKey: "STRING_VALUE", // required
 * //             TagValues: [ // TagValueList // required
 * //               "STRING_VALUE",
 * //             ],
 * //           },
 * //           LFTagPolicy: { // LFTagPolicyResource
 * //             CatalogId: "STRING_VALUE",
 * //             ResourceType: "DATABASE" || "TABLE", // required
 * //             Expression: [ // Expression
 * //               { // LFTag
 * //                 TagKey: "STRING_VALUE", // required
 * //                 TagValues: [ // required
 * //                   "STRING_VALUE",
 * //                 ],
 * //               },
 * //             ],
 * //             ExpressionName: "STRING_VALUE",
 * //           },
 * //           LFTagExpression: { // LFTagExpressionResource
 * //             CatalogId: "STRING_VALUE",
 * //             Name: "STRING_VALUE", // required
 * //           },
 * //           RLSPolicy: { // RLSPolicyResource
 * //             CatalogId: "STRING_VALUE",
 * //             Name: "STRING_VALUE", // required
 * //           },
 * //           UserDefinedFunction: { // UserDefinedFunctionResource
 * //             CatalogId: "STRING_VALUE",
 * //             DatabaseName: "STRING_VALUE", // required
 * //             Name: "STRING_VALUE",
 * //             UserDefinedFunctionWildcard: {},
 * //           },
 * //         },
 * //         Actions: [
 * //           "ALL" || "SELECT" || "ALTER" || "DROP" || "DELETE" || "INSERT" || "DESCRIBE" || "CREATE_DATABASE" || "CREATE_TABLE" || "DATA_LOCATION_ACCESS" || "CREATE_LF_TAG" || "ASSOCIATE" || "GRANT_WITH_LF_TAG_EXPRESSION" || "CREATE_LF_TAG_EXPRESSION" || "CREATE_CATALOG" || "SUPER_USER" || "EXECUTE",
 * //         ],
 * //         IssuingSource: "STRING_VALUE",
 * //         Condition: { // Condition
 * //           Expression: "STRING_VALUE",
 * //         },
 * //       },
 * //     ],
 * //     ContributingRLSPolicies: [ // RLSContributionList
 * //       { // RLSContribution
 * //         Principal: {
 * //           DataLakePrincipalIdentifier: "STRING_VALUE",
 * //         },
 * //         Resource: {
 * //           AnyResource: {
 * //             CatalogId: "STRING_VALUE",
 * //             ResourceType: "TABLE" || "ALL", // required
 * //           },
 * //           Catalog: {
 * //             Id: "STRING_VALUE",
 * //           },
 * //           Database: {
 * //             CatalogId: "STRING_VALUE",
 * //             Name: "STRING_VALUE", // required
 * //           },
 * //           Table: {
 * //             CatalogId: "STRING_VALUE",
 * //             DatabaseName: "STRING_VALUE", // required
 * //             Name: "STRING_VALUE",
 * //             TableWildcard: {},
 * //           },
 * //           TableWithColumns: {
 * //             CatalogId: "STRING_VALUE",
 * //             DatabaseName: "STRING_VALUE", // required
 * //             Name: "STRING_VALUE", // required
 * //             ColumnNames: "<ColumnNames>",
 * //             ColumnWildcard: {
 * //               ExcludedColumnNames: "<ColumnNames>",
 * //             },
 * //           },
 * //           DataLocation: {
 * //             CatalogId: "STRING_VALUE",
 * //             ResourceArn: "STRING_VALUE", // required
 * //           },
 * //           DataCellsFilter: {
 * //             TableCatalogId: "STRING_VALUE",
 * //             DatabaseName: "STRING_VALUE",
 * //             TableName: "STRING_VALUE",
 * //             Name: "STRING_VALUE",
 * //           },
 * //           LFTag: {
 * //             CatalogId: "STRING_VALUE",
 * //             TagKey: "STRING_VALUE", // required
 * //             TagValues: [ // required
 * //               "STRING_VALUE",
 * //             ],
 * //           },
 * //           LFTagPolicy: {
 * //             CatalogId: "STRING_VALUE",
 * //             ResourceType: "DATABASE" || "TABLE", // required
 * //             Expression: [
 * //               {
 * //                 TagKey: "STRING_VALUE", // required
 * //                 TagValues: [ // required
 * //                   "STRING_VALUE",
 * //                 ],
 * //               },
 * //             ],
 * //             ExpressionName: "STRING_VALUE",
 * //           },
 * //           LFTagExpression: {
 * //             CatalogId: "STRING_VALUE",
 * //             Name: "STRING_VALUE", // required
 * //           },
 * //           RLSPolicy: {
 * //             CatalogId: "STRING_VALUE",
 * //             Name: "STRING_VALUE", // required
 * //           },
 * //           UserDefinedFunction: {
 * //             CatalogId: "STRING_VALUE",
 * //             DatabaseName: "STRING_VALUE", // required
 * //             Name: "STRING_VALUE",
 * //             UserDefinedFunctionWildcard: {},
 * //           },
 * //         },
 * //         PolicyName: "STRING_VALUE",
 * //         IssuingSource: "STRING_VALUE",
 * //         Condition: {
 * //           Expression: "STRING_VALUE",
 * //         },
 * //       },
 * //     ],
 * //   },
 * // };
 *
 * ```
 *
 * @param AnalyzeAccessCommandInput - {@link AnalyzeAccessCommandInput}
 * @returns {@link AnalyzeAccessCommandOutput}
 * @see {@link AnalyzeAccessCommandInput} for command's `input` shape.
 * @see {@link AnalyzeAccessCommandOutput} for command's `response` shape.
 * @see {@link LakeFormationClientResolvedConfig | config} for LakeFormationClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>Access to a resource was denied.</p>
 *
 * @throws {@link EntityNotFoundException} (client fault)
 *  <p>A specified entity does not exist.</p>
 *
 * @throws {@link FederationSourceException} (client fault)
 *  <p>A generic exception encapsulating exceptions from the federation source that are not actionable by query engines.</p>
 *
 * @throws {@link FederationSourceRetryableException} (client fault)
 *  <p>The federation source failed. This failure might be temporary. Retry the request.</p>
 *
 * @throws {@link GlueEncryptionException} (client fault)
 *  <p>An encryption operation failed.</p>
 *
 * @throws {@link InternalServiceException} (server fault)
 *  <p>An internal service error occurred.</p>
 *
 * @throws {@link InvalidInputException} (client fault)
 *  <p>The input provided was not valid.</p>
 *
 * @throws {@link OperationTimeoutException} (client fault)
 *  <p>The operation timed out.</p>
 *
 * @throws {@link LakeFormationServiceException}
 * <p>Base exception class for all service exceptions from LakeFormation service.</p>
 *
 *
 * @public
 */
export class AnalyzeAccessCommand extends command<AnalyzeAccessCommandInput, AnalyzeAccessCommandOutput>(
  _ep0,
  _mw0,
  "AnalyzeAccess",
  AnalyzeAccess$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AnalyzeAccessRequest;
      output: AnalyzeAccessResponse;
    };
    sdk: {
      input: AnalyzeAccessCommandInput;
      output: AnalyzeAccessCommandOutput;
    };
  };
}
