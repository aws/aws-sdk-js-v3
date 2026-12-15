// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { SearchTopicsRequest, SearchTopicsResponse } from "../models/models_5";
import { SearchTopics$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link SearchTopicsCommand}.
 */
export interface SearchTopicsCommandInput extends SearchTopicsRequest {}
/**
 * @public
 *
 * The output of {@link SearchTopicsCommand}.
 */
export interface SearchTopicsCommandOutput extends SearchTopicsResponse, __MetadataBearer {}

/**
 * Searches for any Q topic that exists in an Quick account.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { QuickSightClient, SearchTopicsCommand } from "@aws-sdk/client-quicksight"; // ES Modules import
 * // const { QuickSightClient, SearchTopicsCommand } = require("@aws-sdk/client-quicksight"); // CommonJS import
 * // import type { QuickSightClientConfig } from "@aws-sdk/client-quicksight";
 * const config = {}; // type is QuickSightClientConfig
 * const client = new QuickSightClient(config);
 * const input = { // SearchTopicsRequest
 *   AwsAccountId: "STRING_VALUE", // required
 *   Filters: [ // TopicSearchFilterList // required
 *     { // TopicSearchFilter
 *       Operator: "StringEquals" || "StringLike", // required
 *       Name: "QUICKSIGHT_USER" || "QUICKSIGHT_VIEWER_OR_OWNER" || "DIRECT_QUICKSIGHT_VIEWER_OR_OWNER" || "QUICKSIGHT_OWNER" || "DIRECT_QUICKSIGHT_OWNER" || "DIRECT_QUICKSIGHT_SOLE_OWNER" || "TOPIC_NAME", // required
 *       Value: "STRING_VALUE", // required
 *     },
 *   ],
 *   NextToken: "STRING_VALUE",
 *   MaxResults: Number("int"),
 * };
 * const command = new SearchTopicsCommand(input);
 * const response = await client.send(command);
 * // { // SearchTopicsResponse
 * //   TopicSummaryList: [ // TopicSummaries
 * //     { // TopicSummary
 * //       Arn: "STRING_VALUE",
 * //       TopicId: "STRING_VALUE",
 * //       Name: "STRING_VALUE",
 * //       UserExperienceVersion: "LEGACY" || "NEW_READER_EXPERIENCE",
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * //   Status: Number("int"),
 * //   RequestId: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param SearchTopicsCommandInput - {@link SearchTopicsCommandInput}
 * @returns {@link SearchTopicsCommandOutput}
 * @see {@link SearchTopicsCommandInput} for command's `input` shape.
 * @see {@link SearchTopicsCommandOutput} for command's `response` shape.
 * @see {@link QuickSightClientResolvedConfig | config} for QuickSightClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have access to this item. The provided credentials couldn't be validated. You might not be authorized to carry out the
 * request. Make sure that your account is authorized to use the Amazon Quick Sight service, that your policies have the correct
 * permissions, and that you are using the correct credentials.
 *
 * @throws {@link InternalFailureException} (server fault)
 *
 * An internal failure occurred.
 *
 * @throws {@link InvalidNextTokenException} (client fault)
 *
 * The `NextToken` value isn't valid.
 *
 * @throws {@link InvalidParameterValueException} (client fault)
 *
 * One or more parameters has a value that isn't valid.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * One or more resources can't be found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * Access is throttled.
 *
 * @throws {@link UnsupportedUserEditionException} (client fault)
 *
 * This error indicates that you are calling an operation on an Amazon Quick Suite subscription where the edition doesn't include support
 * for that operation. Amazon Quick Suite currently has Standard Edition and Enterprise Edition. Not every operation and capability is
 * available in every edition.
 *
 * @throws {@link QuickSightServiceException}
 *
 * Base exception class for all service exceptions from QuickSight service.
 *
 * @public
 */
export class SearchTopicsCommand extends command<SearchTopicsCommandInput, SearchTopicsCommandOutput>(
  _ep0,
  _mw0,
  "SearchTopics",
  SearchTopics$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: SearchTopicsRequest;
      output: SearchTopicsResponse;
    };
    sdk: {
      input: SearchTopicsCommandInput;
      output: SearchTopicsCommandOutput;
    };
  };
}
