// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  ListAgenticPersonaConfigurationsRequest,
  ListAgenticPersonaConfigurationsResult,
} from "../models/models_0";
import { ListAgenticPersonaConfigurations$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListAgenticPersonaConfigurationsCommand}.
 */
export interface ListAgenticPersonaConfigurationsCommandInput extends ListAgenticPersonaConfigurationsRequest {}
/**
 * @public
 *
 * The output of {@link ListAgenticPersonaConfigurationsCommand}.
 */
export interface ListAgenticPersonaConfigurationsCommandOutput extends ListAgenticPersonaConfigurationsResult, __MetadataBearer {}

/**
 * <p>Lists the agentic persona configurations in your account. This operation is paginated. To get the next page, pass the <code>NextToken</code> from the previous response.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, ListAgenticPersonaConfigurationsCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, ListAgenticPersonaConfigurationsCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // ListAgenticPersonaConfigurationsRequest
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListAgenticPersonaConfigurationsCommand(input);
 * const response = await client.send(command);
 * // { // ListAgenticPersonaConfigurationsResult
 * //   AgenticPersonaConfigurationSummaries: [ // AgenticPersonaConfigurationSummaryPage // required
 * //     { // AgenticPersonaConfigurationSummary
 * //       Id: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE", // required
 * //       Description: "STRING_VALUE",
 * //       AgenticManagementMode: "SELF_MANAGED" || "AMAZON_MANAGED",
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListAgenticPersonaConfigurationsCommandInput - {@link ListAgenticPersonaConfigurationsCommandInput}
 * @returns {@link ListAgenticPersonaConfigurationsCommandOutput}
 * @see {@link ListAgenticPersonaConfigurationsCommandInput} for command's `input` shape.
 * @see {@link ListAgenticPersonaConfigurationsCommandOutput} for command's `response` shape.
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
 * @example Example – Listing persona configurations
 * ```javascript
 * // The following example lists the persona configurations in the account.
 * const input = {
 *   MaxResults: 10
 * };
 * const command = new ListAgenticPersonaConfigurationsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   AgenticPersonaConfigurationSummaries: [
 *     {
 *       Description: "Persona for backend developers.",
 *       Id: "wsapc-a1b2c3d4",
 *       Name: "backend-developer"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListAgenticPersonaConfigurationsCommand extends command<ListAgenticPersonaConfigurationsCommandInput, ListAgenticPersonaConfigurationsCommandOutput>(
  _ep0,
  _mw0,
  "ListAgenticPersonaConfigurations",
  ListAgenticPersonaConfigurations$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListAgenticPersonaConfigurationsRequest;
      output: ListAgenticPersonaConfigurationsResult;
    };
    sdk: {
      input: ListAgenticPersonaConfigurationsCommandInput;
      output: ListAgenticPersonaConfigurationsCommandOutput;
    };
  };
}
