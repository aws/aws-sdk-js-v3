// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateIntermediateTableInput, CreateIntermediateTableOutput } from "../models/models_0";
import { CreateIntermediateTable$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateIntermediateTableCommand}.
 */
export interface CreateIntermediateTableCommandInput extends CreateIntermediateTableInput {}
/**
 * @public
 *
 * The output of {@link CreateIntermediateTableCommand}.
 */
export interface CreateIntermediateTableCommandOutput extends CreateIntermediateTableOutput, __MetadataBearer {}

/**
 * Creates an intermediate table in a membership. The intermediate table is owned by the member with the CAN_QUERY ability. To populate
 * the table with results, use `PopulateIntermediateTable`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CleanRoomsClient, CreateIntermediateTableCommand } from "@aws-sdk/client-cleanrooms"; // ES Modules import
 * // const { CleanRoomsClient, CreateIntermediateTableCommand } = require("@aws-sdk/client-cleanrooms"); // CommonJS import
 * // import type { CleanRoomsClientConfig } from "@aws-sdk/client-cleanrooms";
 * const config = {}; // type is CleanRoomsClientConfig
 * const client = new CleanRoomsClient(config);
 * const input = { // CreateIntermediateTableInput
 *   membershipIdentifier: "STRING_VALUE", // required
 *   name: "STRING_VALUE", // required
 *   description: "STRING_VALUE",
 *   populationAnalysisConfiguration: { // PopulationAnalysisConfiguration Union: only one key present
 *     sqlParameters: { // PopulationAnalysisSqlParameters
 *       queryString: "STRING_VALUE",
 *       analysisTemplateArn: "STRING_VALUE",
 *     },
 *     jobParameters: { // PopulationAnalysisJobParameters
 *       analysisTemplateArn: "STRING_VALUE", // required
 *     },
 *   },
 *   kmsKeyArn: "STRING_VALUE",
 *   retentionInDays: Number("int"),
 *   tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateIntermediateTableCommand(input);
 * const response = await client.send(command);
 * // { // CreateIntermediateTableOutput
 * //   intermediateTable: { // IntermediateTable
 * //     id: "STRING_VALUE", // required
 * //     arn: "STRING_VALUE", // required
 * //     name: "STRING_VALUE", // required
 * //     description: "STRING_VALUE",
 * //     membershipArn: "STRING_VALUE", // required
 * //     membershipId: "STRING_VALUE", // required
 * //     collaborationArn: "STRING_VALUE", // required
 * //     collaborationId: "STRING_VALUE", // required
 * //     childResources: [ // ChildResourceList
 * //       { // ChildResource
 * //         resourceId: "STRING_VALUE",
 * //         resourceType: "INTERMEDIATE_TABLE", // required
 * //         resourceName: "STRING_VALUE", // required
 * //         ownerAccountId: "STRING_VALUE", // required
 * //         resourceStatus: "CREATED" || "POPULATE_STARTED" || "POPULATE_SUCCESS" || "POPULATE_FAILED" || "DISALLOWED_BY_DATA_PROVIDER" || "BASE_TABLE_REMOVED" || "RETENTION_PERIOD_EXPIRED",
 * //       },
 * //     ],
 * //     createTime: new Date("TIMESTAMP"), // required
 * //     updateTime: new Date("TIMESTAMP"), // required
 * //     status: "CREATED" || "POPULATE_STARTED" || "POPULATE_SUCCESS" || "POPULATE_FAILED" || "DISALLOWED_BY_DATA_PROVIDER" || "BASE_TABLE_REMOVED" || "RETENTION_PERIOD_EXPIRED", // required
 * //     statusReason: "STRING_VALUE",
 * //     kmsKeyArn: "STRING_VALUE",
 * //     populationAnalysisConfiguration: { // PopulationAnalysisConfiguration Union: only one key present
 * //       sqlParameters: { // PopulationAnalysisSqlParameters
 * //         queryString: "STRING_VALUE",
 * //         analysisTemplateArn: "STRING_VALUE",
 * //       },
 * //       jobParameters: { // PopulationAnalysisJobParameters
 * //         analysisTemplateArn: "STRING_VALUE", // required
 * //       },
 * //     },
 * //     retentionInDays: Number("int"),
 * //     tableDependencies: [ // DependencyList
 * //       { // IntermediateTableDependency
 * //         id: "STRING_VALUE", // required
 * //         name: "STRING_VALUE", // required
 * //         type: "TABLE" || "INTERMEDIATE_TABLE" || "ID_MAPPING_TABLE", // required
 * //         parentType: "DIRECT" || "INDIRECT", // required
 * //         creatorAccountId: "STRING_VALUE", // required
 * //       },
 * //     ],
 * //     intermediateTableVersion: { // IntermediateTableActiveVersion
 * //       versionId: "STRING_VALUE", // required
 * //       analysisId: "STRING_VALUE", // required
 * //       analysisType: "QUERY" || "JOB", // required
 * //       kmsKeyArn: "STRING_VALUE",
 * //       parameters: { // ParameterMap
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //       inheritedConstraints: { // IntermediateTableInheritedConstraints
 * //         additionalAnalyses: { // InheritedAdditionalAnalyses
 * //           value: "ALLOWED" || "REQUIRED" || "NOT_ALLOWED", // required
 * //           sources: [ // InheritedAdditionalAnalysesSourceList // required
 * //             { // InheritedAdditionalAnalysesSource
 * //               name: "STRING_VALUE", // required
 * //               id: "STRING_VALUE", // required
 * //               type: "TABLE" || "INTERMEDIATE_TABLE" || "ID_MAPPING_TABLE", // required
 * //               value: "ALLOWED" || "REQUIRED" || "NOT_ALLOWED", // required
 * //               sourceAccountId: "STRING_VALUE", // required
 * //             },
 * //           ],
 * //         },
 * //         allowedAdditionalAnalyses: { // InheritedAllowedAdditionalAnalyses
 * //           value: [ // AllowedAdditionalAnalyses // required
 * //             "STRING_VALUE",
 * //           ],
 * //           sources: [ // InheritedAllowedAdditionalAnalysesSourceList // required
 * //             { // InheritedAllowedAdditionalAnalysesSource
 * //               name: "STRING_VALUE", // required
 * //               id: "STRING_VALUE", // required
 * //               type: "TABLE" || "INTERMEDIATE_TABLE" || "ID_MAPPING_TABLE", // required
 * //               value: [ // required
 * //                 "STRING_VALUE",
 * //               ],
 * //               sourceAccountId: "STRING_VALUE", // required
 * //             },
 * //           ],
 * //         },
 * //         allowedResultReceivers: { // InheritedAllowedResultReceivers
 * //           value: [ // AccountIdList // required
 * //             "STRING_VALUE",
 * //           ],
 * //           sources: [ // InheritedAllowedResultReceiversSourceList // required
 * //             { // InheritedAllowedResultReceiversSource
 * //               name: "STRING_VALUE", // required
 * //               id: "STRING_VALUE", // required
 * //               type: "TABLE" || "INTERMEDIATE_TABLE" || "ID_MAPPING_TABLE", // required
 * //               value: [ // required
 * //                 "STRING_VALUE",
 * //               ],
 * //               sourceAccountId: "STRING_VALUE", // required
 * //             },
 * //           ],
 * //         },
 * //         disallowedOutputColumns: { // InheritedDisallowedOutputColumns
 * //           value: [ // AnalysisRuleColumnNameList // required
 * //             "STRING_VALUE",
 * //           ],
 * //           columnLineage: [ // ColumnLineageList // required
 * //             { // ColumnLineageEntry
 * //               column: "STRING_VALUE", // required
 * //               sourceColumn: "STRING_VALUE", // required
 * //               sourceName: "STRING_VALUE", // required
 * //               sourceId: "STRING_VALUE", // required
 * //               sourceType: "TABLE" || "INTERMEDIATE_TABLE" || "ID_MAPPING_TABLE", // required
 * //               sourceAccountId: "STRING_VALUE", // required
 * //             },
 * //           ],
 * //         },
 * //       },
 * //       expirationTime: new Date("TIMESTAMP"),
 * //     },
 * //     analysisRuleTypes: [ // IntermediateTableAnalysisRuleTypeList
 * //       "CUSTOM",
 * //     ],
 * //     schema: { // IntermediateTableSchema
 * //       columns: [ // ColumnList // required
 * //         { // Column
 * //           name: "STRING_VALUE", // required
 * //           type: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateIntermediateTableCommandInput - {@link CreateIntermediateTableCommandInput}
 * @returns {@link CreateIntermediateTableCommandOutput}
 * @see {@link CreateIntermediateTableCommandInput} for command's `input` shape.
 * @see {@link CreateIntermediateTableCommandOutput} for command's `response` shape.
 * @see {@link CleanRoomsClientResolvedConfig | config} for CleanRoomsClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * Caller does not have sufficient access to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * Updating or deleting a resource can cause an inconsistent state.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * Unexpected error during processing of request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * Request references a resource which does not exist.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * Request denied because service quota has been exceeded.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * Request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The input fails to satisfy the specified constraints.
 *
 * @throws {@link CleanRoomsServiceException}
 *
 * Base exception class for all service exceptions from CleanRooms service.
 *
 * @public
 */
export class CreateIntermediateTableCommand extends command<CreateIntermediateTableCommandInput, CreateIntermediateTableCommandOutput>(
  _ep0,
  _mw0,
  "CreateIntermediateTable",
  CreateIntermediateTable$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateIntermediateTableInput;
      output: CreateIntermediateTableOutput;
    };
    sdk: {
      input: CreateIntermediateTableCommandInput;
      output: CreateIntermediateTableCommandOutput;
    };
  };
}
