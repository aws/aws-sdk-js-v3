// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAgenticContextRequest, GetAgenticContextResult } from "../models/models_0";
import { GetAgenticContext$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAgenticContextCommand}.
 */
export interface GetAgenticContextCommandInput extends GetAgenticContextRequest {}
/**
 * @public
 *
 * The output of {@link GetAgenticContextCommand}.
 */
export interface GetAgenticContextCommandOutput extends GetAgenticContextResult, __MetadataBearer {}

/**
 * <p>Describes an agentic context, including its body.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, GetAgenticContextCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, GetAgenticContextCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // GetAgenticContextRequest
 *   AgenticContextId: "STRING_VALUE", // required
 * };
 * const command = new GetAgenticContextCommand(input);
 * const response = await client.send(command);
 * // { // GetAgenticContextResult
 * //   AgenticContext: { // AgenticContext
 * //     Id: "STRING_VALUE", // required
 * //     Name: "STRING_VALUE", // required
 * //     Description: "STRING_VALUE",
 * //     ContextType: "STEERING" || "SKILL" || "WORKFLOW", // required
 * //     TargetFilePath: "STRING_VALUE", // required
 * //     ContextBody: "STRING_VALUE",
 * //     ContextBodySizeBytes: Number("int"),
 * //     CreatedAt: new Date("TIMESTAMP"), // required
 * //     UpdatedAt: new Date("TIMESTAMP"), // required
 * //   },
 * // };
 *
 * ```
 *
 * @param GetAgenticContextCommandInput - {@link GetAgenticContextCommandInput}
 * @returns {@link GetAgenticContextCommandOutput}
 * @see {@link GetAgenticContextCommandInput} for command's `input` shape.
 * @see {@link GetAgenticContextCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The user is not authorized to access a resource.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The resource could not be found.</p>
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
 * @example Example – Getting a context
 * ```javascript
 * // The following example gets a context, including its body.
 * const input = {
 *   AgenticContextId: "wsactx-a1b2c3d4"
 * };
 * const command = new GetAgenticContextCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   AgenticContext: {
 *     ContextBody: "# Coding standards
 *
 * Write unit tests for every change.",
 *     ContextBodySizeBytes: 54,
 *     ContextType: "STEERING",
 *     CreatedAt: "2026-11-01T17:00:00Z",
 *     Description: "Team coding standards for agents.",
 *     Id: "wsactx-a1b2c3d4",
 *     Name: "coding-standards",
 *     TargetFilePath: "coding-standards.md",
 *     UpdatedAt: "2026-11-01T17:00:00Z"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetAgenticContextCommand extends command<GetAgenticContextCommandInput, GetAgenticContextCommandOutput>(
  _ep0,
  _mw0,
  "GetAgenticContext",
  GetAgenticContext$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAgenticContextRequest;
      output: GetAgenticContextResult;
    };
    sdk: {
      input: GetAgenticContextCommandInput;
      output: GetAgenticContextCommandOutput;
    };
  };
}
