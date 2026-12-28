// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListSupportedModelsRequest } from "../models/models_0";
import type { ListSupportedModelsResult } from "../models/models_1";
import { ListSupportedModels$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListSupportedModelsCommand}.
 */
export interface ListSupportedModelsCommandInput extends ListSupportedModelsRequest {}
/**
 * @public
 *
 * The output of {@link ListSupportedModelsCommand}.
 */
export interface ListSupportedModelsCommandOutput extends ListSupportedModelsResult, __MetadataBearer {}

/**
 * Lists the models that you can add to your account's model list, sorted by model ID. This operation is paginated. To get the next page,
 * pass the `NextToken` from the previous response.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, ListSupportedModelsCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, ListSupportedModelsCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // ListSupportedModelsRequest
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListSupportedModelsCommand(input);
 * const response = await client.send(command);
 * // { // ListSupportedModelsResult
 * //   ModelSummaries: [ // ModelSummaryList // required
 * //     { // ModelSummary
 * //       ModelId: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListSupportedModelsCommandInput - {@link ListSupportedModelsCommandInput}
 * @returns {@link ListSupportedModelsCommandOutput}
 * @see {@link ListSupportedModelsCommandInput} for command's `input` shape.
 * @see {@link ListSupportedModelsCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The user is not authorized to access a resource.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was throttled. Retry the request with exponential backoff.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * Your request failed validation. Check the error message for the parameter that isn't valid.
 *
 * @throws {@link WorkSpacesServiceException}
 *
 * Base exception class for all service exceptions from WorkSpaces service.
 *
 * @example Example – Listing the models that Agentic WorkSpaces supports
 * ```javascript
 * // The following example lists the first two models that you can add to your account's model list. To get the next page, call ListSupportedModels again with the returned NextToken.
 * const input = {
 *   MaxResults: 2
 * };
 * const command = new ListSupportedModelsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   ModelSummaries: [
 *     {
 *       ModelId: "anthropic.claude-haiku-5-5",
 *       Name: "Claude Haiku 5.5"
 *     },
 *     {
 *       ModelId: "anthropic.claude-opus-5-5",
 *       Name: "Claude Opus 5.5"
 *     }
 *   ],
 *   NextToken: "eyJsYXN0IjoiYW50aHJvcGljLmNsYXVkZS1vcHVzLTUtNSJ9EXAMPLE"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListSupportedModelsCommand extends command<ListSupportedModelsCommandInput, ListSupportedModelsCommandOutput>(
  _ep0,
  _mw0,
  "ListSupportedModels",
  ListSupportedModels$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListSupportedModelsRequest;
      output: ListSupportedModelsResult;
    };
    sdk: {
      input: ListSupportedModelsCommandInput;
      output: ListSupportedModelsCommandOutput;
    };
  };
}
