// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListDatasetExamplesRequest, ListDatasetExamplesResponse } from "../models/models_0";
import { ListDatasetExamples$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListDatasetExamplesCommand}.
 */
export interface ListDatasetExamplesCommandInput extends ListDatasetExamplesRequest {}
/**
 * @public
 *
 * The output of {@link ListDatasetExamplesCommand}.
 */
export interface ListDatasetExamplesCommandOutput extends ListDatasetExamplesResponse, __MetadataBearer {}

/**
 * Returns paginated examples from the dataset. The server embeds the resolved version in the pagination token. Once pagination begins,
 * all subsequent pages are pinned to that version regardless of concurrent mutations. A request with a pagination token can omit
 * `datasetVersion`. If it sets a version that differs from the token's version, the request fails with a `ValidationException`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BedrockAgentCoreControlClient, ListDatasetExamplesCommand } from "@aws-sdk/client-bedrock-agentcore-control"; // ES Modules import
 * // const { BedrockAgentCoreControlClient, ListDatasetExamplesCommand } = require("@aws-sdk/client-bedrock-agentcore-control"); // CommonJS import
 * // import type { BedrockAgentCoreControlClientConfig } from "@aws-sdk/client-bedrock-agentcore-control";
 * const config = {}; // type is BedrockAgentCoreControlClientConfig
 * const client = new BedrockAgentCoreControlClient(config);
 * const input = { // ListDatasetExamplesRequest
 *   datasetId: "STRING_VALUE", // required
 *   datasetVersion: "STRING_VALUE",
 *   filter: { // ListDatasetExamplesFilter
 *     generationIds: [ // DatasetGenerationIdList
 *       "STRING_VALUE",
 *     ],
 *     exampleFields: [ // ExampleFieldConditionList
 *       { // ExampleFieldCondition
 *         anyOf: [ // ExampleFieldList
 *           "TURNS" || "INPUT" || "ACTOR_PROFILE",
 *         ],
 *       },
 *     ],
 *   },
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListDatasetExamplesCommand(input);
 * const response = await client.send(command);
 * // { // ListDatasetExamplesResponse
 * //   datasetArn: "STRING_VALUE", // required
 * //   datasetId: "STRING_VALUE", // required
 * //   datasetVersion: "STRING_VALUE", // required
 * //   examples: [ // DatasetExampleList // required
 * //     "DOCUMENT_VALUE",
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListDatasetExamplesCommandInput - {@link ListDatasetExamplesCommandInput}
 * @returns {@link ListDatasetExamplesCommandOutput}
 * @see {@link ListDatasetExamplesCommandInput} for command's `input` shape.
 * @see {@link ListDatasetExamplesCommandOutput} for command's `response` shape.
 * @see {@link BedrockAgentCoreControlClientResolvedConfig | config} for BedrockAgentCoreControlClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * This exception is thrown when a request is denied per access permissions
 *
 * @throws {@link ConflictException} (client fault)
 *
 * This exception is thrown when there is a conflict performing an operation
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * This exception is thrown if there was an unexpected error during processing of request
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * This exception is thrown when a resource referenced by the operation does not exist
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * This exception is thrown when the number of requests exceeds the limit
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The input fails to satisfy the constraints specified by the service.
 *
 * @throws {@link BedrockAgentCoreControlServiceException}
 *
 * Base exception class for all service exceptions from BedrockAgentCoreControl service.
 *
 * @public
 */
export class ListDatasetExamplesCommand extends command<ListDatasetExamplesCommandInput, ListDatasetExamplesCommandOutput>(
  _ep0,
  _mw0,
  "ListDatasetExamples",
  ListDatasetExamples$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListDatasetExamplesRequest;
      output: ListDatasetExamplesResponse;
    };
    sdk: {
      input: ListDatasetExamplesCommandInput;
      output: ListDatasetExamplesCommandOutput;
    };
  };
}
