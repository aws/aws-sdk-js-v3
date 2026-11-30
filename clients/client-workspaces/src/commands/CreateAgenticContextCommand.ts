// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateAgenticContextRequest, CreateAgenticContextResult } from "../models/models_0";
import { CreateAgenticContext$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateAgenticContextCommand}.
 */
export interface CreateAgenticContextCommandInput extends CreateAgenticContextRequest {}
/**
 * @public
 *
 * The output of {@link CreateAgenticContextCommand}.
 */
export interface CreateAgenticContextCommandOutput extends CreateAgenticContextResult, __MetadataBearer {}

/**
 * <p>Creates an agentic context, which is Markdown content that the service writes to a file on the WorkSpace for the agent to use. The name must be unique among the contexts in your account. If it isn't, the operation returns <code>ConflictException</code>, and its <code>ResourceId</code> identifies the existing context. If the tags would exceed the limit of 50 tags per resource, the operation returns <code>ServiceQuotaExceededException</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, CreateAgenticContextCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, CreateAgenticContextCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // CreateAgenticContextRequest
 *   ClientToken: "STRING_VALUE",
 *   Name: "STRING_VALUE", // required
 *   Description: "STRING_VALUE",
 *   ContextType: "STEERING" || "SKILL" || "WORKFLOW", // required
 *   TargetFilePath: "STRING_VALUE", // required
 *   ContextBody: "STRING_VALUE",
 *   Tags: [ // TagList
 *     { // Tag
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 * };
 * const command = new CreateAgenticContextCommand(input);
 * const response = await client.send(command);
 * // { // CreateAgenticContextResult
 * //   AgenticContextId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreateAgenticContextCommandInput - {@link CreateAgenticContextCommandInput}
 * @returns {@link CreateAgenticContextCommandOutput}
 * @see {@link CreateAgenticContextCommandInput} for command's `input` shape.
 * @see {@link CreateAgenticContextCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The user is not authorized to access a resource.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of a resource, for example because a name is already in use or the resource is still in use. Resolve the conflict, and then retry your request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The resource could not be found.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota. Request a quota increase or reduce the number of resources in your request.</p>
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
 * @example Example – Creating a steering context
 * ```javascript
 * // The following example creates a steering context that agents read from the file coding-standards.md.
 * const input = {
 *   ClientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   ContextBody: "# Coding standards
 *
 * Write unit tests for every change.",
 *   ContextType: "STEERING",
 *   Description: "Team coding standards for agents.",
 *   Name: "coding-standards",
 *   Tags: [
 *     {
 *       Key: "team",
 *       Value: "platform"
 *     }
 *   ],
 *   TargetFilePath: "coding-standards.md"
 * };
 * const command = new CreateAgenticContextCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   AgenticContextId: "wsactx-a1b2c3d4"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateAgenticContextCommand extends command<CreateAgenticContextCommandInput, CreateAgenticContextCommandOutput>(
  _ep0,
  _mw0,
  "CreateAgenticContext",
  CreateAgenticContext$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateAgenticContextRequest;
      output: CreateAgenticContextResult;
    };
    sdk: {
      input: CreateAgenticContextCommandInput;
      output: CreateAgenticContextCommandOutput;
    };
  };
}
