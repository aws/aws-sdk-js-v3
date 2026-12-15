// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { BatchGetModelRequest, BatchGetModelResult } from "../models/models_0";
import { BatchGetModel$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link BatchGetModelCommand}.
 */
export interface BatchGetModelCommandInput extends BatchGetModelRequest {}
/**
 * @public
 *
 * The output of {@link BatchGetModelCommand}.
 */
export interface BatchGetModelCommandOutput extends BatchGetModelResult, __MetadataBearer {}

/**
 * <p>Describes the specified models from the supported model catalog.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, BatchGetModelCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, BatchGetModelCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // BatchGetModelRequest
 *   ModelIds: [ // ModelLookupIdList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new BatchGetModelCommand(input);
 * const response = await client.send(command);
 * // { // BatchGetModelResult
 * //   Models: [ // ModelList // required
 * //     { // Model
 * //       ModelId: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   Errors: [ // ModelErrorList // required
 * //     { // ModelError
 * //       ModelId: "STRING_VALUE", // required
 * //       ErrorCode: "NOT_FOUND", // required
 * //       Message: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param BatchGetModelCommandInput - {@link BatchGetModelCommandInput}
 * @returns {@link BatchGetModelCommandOutput}
 * @see {@link BatchGetModelCommandInput} for command's `input` shape.
 * @see {@link BatchGetModelCommandOutput} for command's `response` shape.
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
 * @example Example – Getting details for several models
 * ```javascript
 * // The following example gets two models. The second model ID doesn't exist, so it's returned in Errors.
 * const input = {
 *   ModelIds: [
 *     "anthropic.claude-sonnet-5-5",
 *     "example.unknown-model"
 *   ]
 * };
 * const command = new BatchGetModelCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Errors: [
 *     {
 *       ErrorCode: "NOT_FOUND",
 *       Message: "The model example.unknown-model was not found.",
 *       ModelId: "example.unknown-model"
 *     }
 *   ],
 *   Models: [
 *     {
 *       ModelId: "anthropic.claude-sonnet-5-5",
 *       Name: "Claude Sonnet 5.5"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class BatchGetModelCommand extends command<BatchGetModelCommandInput, BatchGetModelCommandOutput>(
  _ep0,
  _mw0,
  "BatchGetModel",
  BatchGetModel$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: BatchGetModelRequest;
      output: BatchGetModelResult;
    };
    sdk: {
      input: BatchGetModelCommandInput;
      output: BatchGetModelCommandOutput;
    };
  };
}
