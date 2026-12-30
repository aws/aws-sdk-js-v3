// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { SearchTaskTemplatesResponse } from "../models/models_3";
import type { SearchTaskTemplatesRequest } from "../models/models_4";
import { SearchTaskTemplates$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link SearchTaskTemplatesCommand}.
 */
export interface SearchTaskTemplatesCommandInput extends SearchTaskTemplatesRequest {}
/**
 * @public
 *
 * The output of {@link SearchTaskTemplatesCommand}.
 */
export interface SearchTaskTemplatesCommandOutput extends SearchTaskTemplatesResponse, __MetadataBearer {}

/**
 * Searches task templates in an Connect Customer instance, with optional filtering.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectClient, SearchTaskTemplatesCommand } from "@aws-sdk/client-connect"; // ES Modules import
 * // const { ConnectClient, SearchTaskTemplatesCommand } = require("@aws-sdk/client-connect"); // CommonJS import
 * // import type { ConnectClientConfig } from "@aws-sdk/client-connect";
 * const config = {}; // type is ConnectClientConfig
 * const client = new ConnectClient(config);
 * const input = { // SearchTaskTemplatesRequest
 *   InstanceId: "STRING_VALUE", // required
 *   NextToken: "STRING_VALUE",
 *   MaxResults: Number("int"),
 *   SearchFilter: { // TaskTemplateSearchFilter
 *     AttributeFilter: { // ControlPlaneAttributeFilter
 *       OrConditions: [ // CommonAttributeOrConditionList
 *         { // CommonAttributeAndCondition
 *           TagConditions: [ // TagAndConditionList
 *             { // TagCondition
 *               TagKey: "STRING_VALUE",
 *               TagValue: "STRING_VALUE",
 *             },
 *           ],
 *         },
 *       ],
 *       AndCondition: {
 *         TagConditions: [
 *           {
 *             TagKey: "STRING_VALUE",
 *             TagValue: "STRING_VALUE",
 *           },
 *         ],
 *       },
 *       TagCondition: "<TagCondition>",
 *     },
 *     TaskTemplateAttributeFilter: { // TaskTemplateAttributeFilter
 *       OrConditions: [ // TaskTemplateAttributeOrConditionList
 *         { // TaskTemplateAttributeAndCondition
 *           TagConditions: [
 *             "<TagCondition>",
 *           ],
 *         },
 *       ],
 *       AndCondition: {
 *         TagConditions: [
 *           "<TagCondition>",
 *         ],
 *       },
 *       TagCondition: "<TagCondition>",
 *     },
 *   },
 *   SearchCriteria: { // TaskTemplateSearchCriteria
 *     OrConditions: [ // TaskTemplateSearchConditionList
 *       {
 *         OrConditions: [
 *           "<TaskTemplateSearchCriteria>",
 *         ],
 *         AndConditions: [
 *           "<TaskTemplateSearchCriteria>",
 *         ],
 *         StringCondition: { // StringCondition
 *           FieldName: "STRING_VALUE",
 *           Value: "STRING_VALUE",
 *           ComparisonType: "STARTS_WITH" || "CONTAINS" || "EXACT" || "RELEVANCE",
 *         },
 *       },
 *     ],
 *     AndConditions: [
 *       "<TaskTemplateSearchCriteria>",
 *     ],
 *     StringCondition: {
 *       FieldName: "STRING_VALUE",
 *       Value: "STRING_VALUE",
 *       ComparisonType: "STARTS_WITH" || "CONTAINS" || "EXACT" || "RELEVANCE",
 *     },
 *   },
 * };
 * const command = new SearchTaskTemplatesCommand(input);
 * const response = await client.send(command);
 * // { // SearchTaskTemplatesResponse
 * //   TaskTemplates: [ // TaskTemplateSearchSummaryList // required
 * //     { // TaskTemplateSearchSummary
 * //       Id: "STRING_VALUE", // required
 * //       Arn: "STRING_VALUE", // required
 * //       InstanceId: "STRING_VALUE",
 * //       Name: "STRING_VALUE", // required
 * //       Description: "STRING_VALUE",
 * //       Status: "ACTIVE" || "INACTIVE",
 * //       ContactFlowId: "STRING_VALUE",
 * //       SelfAssignFlowId: "STRING_VALUE",
 * //       Fields: [ // TaskTemplateFields
 * //         { // TaskTemplateField
 * //           Id: { // TaskTemplateFieldIdentifier
 * //             Name: "STRING_VALUE",
 * //           },
 * //           Description: "STRING_VALUE",
 * //           Type: "NAME" || "DESCRIPTION" || "SCHEDULED_TIME" || "QUICK_CONNECT" || "URL" || "NUMBER" || "TEXT" || "TEXT_AREA" || "DATE_TIME" || "BOOLEAN" || "SINGLE_SELECT" || "EMAIL" || "SELF_ASSIGN" || "EXPIRY_DURATION",
 * //           SingleSelectOptions: [ // SingleSelectOptions
 * //             "STRING_VALUE",
 * //           ],
 * //         },
 * //       ],
 * //       Tags: { // TagMap
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //       LastModifiedTime: new Date("TIMESTAMP"),
 * //       CreatedTime: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * //   ApproximateTotalCount: Number("long"),
 * // };
 *
 * ```
 *
 * @param SearchTaskTemplatesCommandInput - {@link SearchTaskTemplatesCommandInput}
 * @returns {@link SearchTaskTemplatesCommandOutput}
 * @see {@link SearchTaskTemplatesCommandInput} for command's `input` shape.
 * @see {@link SearchTaskTemplatesCommandOutput} for command's `response` shape.
 * @see {@link ConnectClientResolvedConfig | config} for ConnectClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient permissions to perform this action.
 *
 * @throws {@link InternalServiceException} (server fault)
 *
 * Request processing failed because of an error or failure with the service.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *
 * One or more of the specified parameters are not valid.
 *
 * @throws {@link InvalidRequestException} (client fault)
 *
 * The request is not valid.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The throttling limit has been exceeded.
 *
 * @throws {@link ConnectServiceException}
 *
 * Base exception class for all service exceptions from Connect service.
 *
 * @example SearchTaskTemplates
 * ```javascript
 * // Searches for task templates in an Amazon Connect instance whose name starts with a given value.
 * const input = {
 *   InstanceId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE33333",
 *   MaxResults: 10,
 *   SearchCriteria: {
 *     StringCondition: {
 *       ComparisonType: "STARTS_WITH",
 *       FieldName: "templateName",
 *       Value: "Customer"
 *     }
 *   }
 * };
 * const command = new SearchTaskTemplatesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   ApproximateTotalCount: 1,
 *   TaskTemplates: [
 *     {
 *       Arn: "arn:aws:connect:aa-example-1:111122223333:instance/a1b2c3d4-5678-90ab-cdef-EXAMPLE33333/task-template/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *       ContactFlowId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE22222",
 *       CreatedTime: "2026-11-15T14:30:00Z",
 *       Description: "Task template for customer follow-up requests.",
 *       Fields: [
 *         {
 *           Id: {
 *             Name: "Name"
 *           },
 *           Type: "NAME"
 *         },
 *         {
 *           Id: {
 *             Name: "Description"
 *           },
 *           Type: "DESCRIPTION"
 *         }
 *       ],
 *       Id: "a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *       InstanceId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE33333",
 *       LastModifiedTime: "2026-12-01T10:00:00Z",
 *       Name: "Customer follow-up",
 *       Status: "ACTIVE",
 *       Tags: {
 *         Team: "Support"
 *       }
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class SearchTaskTemplatesCommand extends command<SearchTaskTemplatesCommandInput, SearchTaskTemplatesCommandOutput>(
  _ep0,
  _mw0,
  "SearchTaskTemplates",
  SearchTaskTemplates$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: SearchTaskTemplatesRequest;
      output: SearchTaskTemplatesResponse;
    };
    sdk: {
      input: SearchTaskTemplatesCommandInput;
      output: SearchTaskTemplatesCommandOutput;
    };
  };
}
