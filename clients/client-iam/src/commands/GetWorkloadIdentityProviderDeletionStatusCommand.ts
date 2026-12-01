// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  GetWorkloadIdentityProviderDeletionStatusRequest,
  GetWorkloadIdentityProviderDeletionStatusResponse,
} from "../models/models_0";
import { GetWorkloadIdentityProviderDeletionStatus$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetWorkloadIdentityProviderDeletionStatusCommand}.
 */
export interface GetWorkloadIdentityProviderDeletionStatusCommandInput extends GetWorkloadIdentityProviderDeletionStatusRequest {}
/**
 * @public
 *
 * The output of {@link GetWorkloadIdentityProviderDeletionStatusCommand}.
 */
export interface GetWorkloadIdentityProviderDeletionStatusCommandOutput extends GetWorkloadIdentityProviderDeletionStatusResponse, __MetadataBearer {}

/**
 * <p>Reads the status of the deletion whose identifier <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_DeleteWorkloadIdentityProvider.html">DeleteWorkloadIdentityProvider</a> returned. Only the account that sent the
 *             delete can read it, and only until the identifier expires.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, GetWorkloadIdentityProviderDeletionStatusCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, GetWorkloadIdentityProviderDeletionStatusCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // GetWorkloadIdentityProviderDeletionStatusRequest
 *   DeletionTaskId: "STRING_VALUE", // required
 * };
 * const command = new GetWorkloadIdentityProviderDeletionStatusCommand(input);
 * const response = await client.send(command);
 * // { // GetWorkloadIdentityProviderDeletionStatusResponse
 * //   WorkloadIdentityProviderArn: "STRING_VALUE", // required
 * //   Status: "SUCCEEDED" || "IN_PROGRESS" || "FAILED" || "NOT_STARTED", // required
 * // };
 *
 * ```
 *
 * @param GetWorkloadIdentityProviderDeletionStatusCommandInput - {@link GetWorkloadIdentityProviderDeletionStatusCommandInput}
 * @returns {@link GetWorkloadIdentityProviderDeletionStatusCommandOutput}
 * @see {@link GetWorkloadIdentityProviderDeletionStatusCommandInput} for command's `input` shape.
 * @see {@link GetWorkloadIdentityProviderDeletionStatusCommandOutput} for command's `response` shape.
 * @see {@link IAMClientResolvedConfig | config} for IAMClient's `config` shape.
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
export class GetWorkloadIdentityProviderDeletionStatusCommand extends command<GetWorkloadIdentityProviderDeletionStatusCommandInput, GetWorkloadIdentityProviderDeletionStatusCommandOutput>(
  _ep0,
  _mw0,
  "GetWorkloadIdentityProviderDeletionStatus",
  GetWorkloadIdentityProviderDeletionStatus$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetWorkloadIdentityProviderDeletionStatusRequest;
      output: GetWorkloadIdentityProviderDeletionStatusResponse;
    };
    sdk: {
      input: GetWorkloadIdentityProviderDeletionStatusCommandInput;
      output: GetWorkloadIdentityProviderDeletionStatusCommandOutput;
    };
  };
}
