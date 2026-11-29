// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListAccountModelsRequest, ListAccountModelsResult } from "../models/models_0";
import { ListAccountModels$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListAccountModelsCommand}.
 */
export interface ListAccountModelsCommandInput extends ListAccountModelsRequest {}
/**
 * @public
 *
 * The output of {@link ListAccountModelsCommand}.
 */
export interface ListAccountModelsCommandOutput extends ListAccountModelsResult, __MetadataBearer {}

/**
 * <p>Lists the models on your account's model list, sorted by model ID. This operation is paginated. To get the next page, pass the <code>NextToken</code> from the previous response.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, ListAccountModelsCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, ListAccountModelsCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // ListAccountModelsRequest
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListAccountModelsCommand(input);
 * const response = await client.send(command);
 * // { // ListAccountModelsResult
 * //   Models: [ // AccountModelList // required
 * //     { // AccountModel
 * //       ModelId: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE",
 * //       Status: "ASSOCIATED", // required
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListAccountModelsCommandInput - {@link ListAccountModelsCommandInput}
 * @returns {@link ListAccountModelsCommandOutput}
 * @see {@link ListAccountModelsCommandInput} for command's `input` shape.
 * @see {@link ListAccountModelsCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The user is not authorized to access a resource.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled. Retry the request with exponential backoff.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>Your request failed validation. Check the error message for the parameter that isn't valid.</p>
 *
 * @throws {@link WorkSpacesServiceException}
 * <p>Base exception class for all service exceptions from WorkSpaces service.</p>
 *
 *
 * @example Example – Listing the models on an account's model list
 * ```javascript
 * // The following example lists the models on the calling account's model list.
 * const input = {
 *   MaxResults: 25
 * };
 * const command = new ListAccountModelsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Models: [
 *     {
 *       ModelId: "anthropic.claude-opus-5-5",
 *       Name: "Claude Opus 5.5",
 *       Status: "ASSOCIATED"
 *     },
 *     {
 *       ModelId: "anthropic.claude-sonnet-5-5",
 *       Name: "Claude Sonnet 5.5",
 *       Status: "ASSOCIATED"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListAccountModelsCommand extends command<ListAccountModelsCommandInput, ListAccountModelsCommandOutput>(
  _ep0,
  _mw0,
  "ListAccountModels",
  ListAccountModels$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListAccountModelsRequest;
      output: ListAccountModelsResult;
    };
    sdk: {
      input: ListAccountModelsCommandInput;
      output: ListAccountModelsCommandOutput;
    };
  };
}
