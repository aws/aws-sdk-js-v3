// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteQuestionSetVersionRequest, DeleteQuestionSetVersionResponse } from "../models/models_0";
import { DeleteQuestionSetVersion$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteQuestionSetVersionCommand}.
 */
export interface DeleteQuestionSetVersionCommandInput extends DeleteQuestionSetVersionRequest {}
/**
 * @public
 *
 * The output of {@link DeleteQuestionSetVersionCommand}.
 */
export interface DeleteQuestionSetVersionCommandOutput extends DeleteQuestionSetVersionResponse, __MetadataBearer {}

/**
 * Deletes a published version of the specified question set. You can't delete a version while a feed references it, including an archived
 * feed. You can't restore a deleted version, and Elemental Inference doesn't reuse its number.
 *
 * You can't delete the DRAFT version on its own. To delete DRAFT, delete the question set by using DeleteQuestionSet.
 *
 * Deleting a version doesn't change the latestVersion of the question set, even if you delete the highest version.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ElementalInferenceClient, DeleteQuestionSetVersionCommand } from "@aws-sdk/client-elementalinference"; // ES Modules import
 * // const { ElementalInferenceClient, DeleteQuestionSetVersionCommand } = require("@aws-sdk/client-elementalinference"); // CommonJS import
 * // import type { ElementalInferenceClientConfig } from "@aws-sdk/client-elementalinference";
 * const config = {}; // type is ElementalInferenceClientConfig
 * const client = new ElementalInferenceClient(config);
 * const input = { // DeleteQuestionSetVersionRequest
 *   id: "STRING_VALUE", // required
 *   questionSetVersion: "STRING_VALUE", // required
 * };
 * const command = new DeleteQuestionSetVersionCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteQuestionSetVersionCommandInput - {@link DeleteQuestionSetVersionCommandInput}
 * @returns {@link DeleteQuestionSetVersionCommandOutput}
 * @see {@link DeleteQuestionSetVersionCommandInput} for command's `input` shape.
 * @see {@link DeleteQuestionSetVersionCommandOutput} for command's `response` shape.
 * @see {@link ElementalInferenceClientResolvedConfig | config} for ElementalInferenceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request could not be completed due to a conflict.
 *
 * @throws {@link InternalServerErrorException} (server fault)
 *
 * An internal server error occurred. This is a temporary condition and the request can be retried. If the problem persists, contact AWS
 * Support.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The resource specified in the action doesn't exist.
 *
 * @throws {@link TooManyRequestException} (client fault)
 *
 * The request was denied due to request throttling. Too many requests have been made within a given time period. Reduce the frequency of
 * requests and use exponential backoff when retrying.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The input fails to satisfy the constraints specified by the service. Check the error message for details about which parameter or field
 * is invalid and correct the request before retrying.
 *
 * @throws {@link ElementalInferenceServiceException}
 *
 * Base exception class for all service exceptions from ElementalInference service.
 *
 * @public
 */
export class DeleteQuestionSetVersionCommand extends command<DeleteQuestionSetVersionCommandInput, DeleteQuestionSetVersionCommandOutput>(
  _ep0,
  _mw0,
  "DeleteQuestionSetVersion",
  DeleteQuestionSetVersion$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteQuestionSetVersionRequest;
      output: {};
    };
    sdk: {
      input: DeleteQuestionSetVersionCommandInput;
      output: DeleteQuestionSetVersionCommandOutput;
    };
  };
}
