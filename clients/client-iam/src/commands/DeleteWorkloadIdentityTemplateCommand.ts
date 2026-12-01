// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteWorkloadIdentityTemplateRequest, DeleteWorkloadIdentityTemplateResponse } from "../models/models_0";
import { DeleteWorkloadIdentityTemplate$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteWorkloadIdentityTemplateCommand}.
 */
export interface DeleteWorkloadIdentityTemplateCommandInput extends DeleteWorkloadIdentityTemplateRequest {}
/**
 * @public
 *
 * The output of {@link DeleteWorkloadIdentityTemplateCommand}.
 */
export interface DeleteWorkloadIdentityTemplateCommandOutput extends DeleteWorkloadIdentityTemplateResponse, __MetadataBearer {}

/**
 * <p>Deletes a workload identity template, addressed by its own ARN. A template that does
 *             not exist returns <code>NoSuchEntityException</code> rather than success, so a
 *             mis-addressed ARN cannot read as a completed delete.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, DeleteWorkloadIdentityTemplateCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, DeleteWorkloadIdentityTemplateCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // DeleteWorkloadIdentityTemplateRequest
 *   WorkloadIdentityTemplateArn: "STRING_VALUE", // required
 * };
 * const command = new DeleteWorkloadIdentityTemplateCommand(input);
 * const response = await client.send(command);
 * // { // DeleteWorkloadIdentityTemplateResponse
 * //   WorkloadIdentityTemplateArn: "STRING_VALUE", // required
 * //   Status: "SUCCEEDED", // required
 * // };
 *
 * ```
 *
 * @param DeleteWorkloadIdentityTemplateCommandInput - {@link DeleteWorkloadIdentityTemplateCommandInput}
 * @returns {@link DeleteWorkloadIdentityTemplateCommandOutput}
 * @see {@link DeleteWorkloadIdentityTemplateCommandInput} for command's `input` shape.
 * @see {@link DeleteWorkloadIdentityTemplateCommandOutput} for command's `response` shape.
 * @see {@link IAMClientResolvedConfig | config} for IAMClient's `config` shape.
 *
 * @throws {@link ConcurrentModificationException} (client fault)
 *  <p>The request was rejected because multiple requests to change this object were submitted
 *       simultaneously. Wait a few minutes and submit your request again.</p>
 *
 * @throws {@link InvalidInputException} (client fault)
 *  <p>The request was rejected because an invalid or out-of-range value was supplied for an
 *       input parameter.</p>
 *
 * @throws {@link NoSuchEntityException} (client fault)
 *  <p>The request was rejected because it referenced a resource entity that does not exist. The
 *       error message describes the resource.</p>
 *
 * @throws {@link ServiceFailureException} (server fault)
 *  <p>The request processing has failed because of an unknown error, exception or
 *       failure.</p>
 *
 * @throws {@link IAMServiceException}
 * <p>Base exception class for all service exceptions from IAM service.</p>
 *
 *
 * @public
 */
export class DeleteWorkloadIdentityTemplateCommand extends command<DeleteWorkloadIdentityTemplateCommandInput, DeleteWorkloadIdentityTemplateCommandOutput>(
  _ep0,
  _mw0,
  "DeleteWorkloadIdentityTemplate",
  DeleteWorkloadIdentityTemplate$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteWorkloadIdentityTemplateRequest;
      output: DeleteWorkloadIdentityTemplateResponse;
    };
    sdk: {
      input: DeleteWorkloadIdentityTemplateCommandInput;
      output: DeleteWorkloadIdentityTemplateCommandOutput;
    };
  };
}
