// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  PutServerlessDataRetentionResourcesRequest,
  PutServerlessDataRetentionResourcesResponse,
} from "../models/models_0";
import { PutServerlessDataRetentionResources$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutServerlessDataRetentionResourcesCommand}.
 */
export interface PutServerlessDataRetentionResourcesCommandInput extends PutServerlessDataRetentionResourcesRequest {}
/**
 * @public
 *
 * The output of {@link PutServerlessDataRetentionResourcesCommand}.
 */
export interface PutServerlessDataRetentionResourcesCommandOutput extends PutServerlessDataRetentionResourcesResponse, __MetadataBearer {}

/**
 * <p>Configures the serverless data retention resources for a Wickr network, including the Amazon S3 bucket and Amazon Web Services KMS key used to store retained data.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WickrClient, PutServerlessDataRetentionResourcesCommand } from "@aws-sdk/client-wickr"; // ES Modules import
 * // const { WickrClient, PutServerlessDataRetentionResourcesCommand } = require("@aws-sdk/client-wickr"); // CommonJS import
 * // import type { WickrClientConfig } from "@aws-sdk/client-wickr";
 * const config = {}; // type is WickrClientConfig
 * const client = new WickrClient(config);
 * const input = { // PutServerlessDataRetentionResourcesRequest
 *   networkId: "STRING_VALUE", // required
 *   s3BucketName: "STRING_VALUE", // required
 *   kmsKeyArn: "STRING_VALUE", // required
 *   passwordRecoveryKmsKeyArn: "STRING_VALUE",
 * };
 * const command = new PutServerlessDataRetentionResourcesCommand(input);
 * const response = await client.send(command);
 * // { // PutServerlessDataRetentionResourcesResponse
 * //   message: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param PutServerlessDataRetentionResourcesCommandInput - {@link PutServerlessDataRetentionResourcesCommandInput}
 * @returns {@link PutServerlessDataRetentionResourcesCommandOutput}
 * @see {@link PutServerlessDataRetentionResourcesCommandInput} for command's `input` shape.
 * @see {@link PutServerlessDataRetentionResourcesCommandOutput} for command's `response` shape.
 * @see {@link WickrClientResolvedConfig | config} for WickrClient's `config` shape.
 *
 * @throws {@link BadRequestError} (client fault)
 *  <p>The request was invalid or malformed. This error occurs when the request parameters do not meet the API requirements, such as invalid field values, missing required parameters, or improperly formatted data.</p>
 *
 * @throws {@link ForbiddenError} (client fault)
 *  <p>Access to the requested resource is forbidden. This error occurs when the authenticated user does not have the necessary permissions to perform the requested operation, even though they are authenticated.</p>
 *
 * @throws {@link InternalServerError} (server fault)
 *  <p>An unexpected error occurred on the server while processing the request. This indicates a problem with the Wickr service itself rather than with the request. If this error persists, contact Amazon Web Services Support.</p>
 *
 * @throws {@link RateLimitError} (client fault)
 *  <p>The request was throttled because too many requests were sent in a short period of time. Wait a moment and retry the request. Consider implementing exponential backoff in your application.</p>
 *
 * @throws {@link ResourceNotFoundError} (client fault)
 *  <p>The requested resource could not be found. This error occurs when you try to access or modify a network, user, bot, security group, or other resource that doesn't exist or has been deleted.</p>
 *
 * @throws {@link UnauthorizedError} (client fault)
 *  <p>The request was not authenticated or the authentication credentials were invalid. This error occurs when the request lacks valid authentication credentials or the credentials have expired.</p>
 *
 * @throws {@link ValidationError} (client fault)
 *  <p>One or more fields in the request failed validation. This error provides detailed information about which fields were invalid and why, allowing you to correct the request and retry.</p>
 *
 * @throws {@link WickrServiceException}
 * <p>Base exception class for all service exceptions from Wickr service.</p>
 *
 *
 * @example Put serverless resources successfully
 * ```javascript
 * //
 * const input = {
 *   kmsKeyArn: "arn:aws:kms:us-west-2:123456789012:key/abcdef01-2345-6789-abcd-ef0123456789",
 *   networkId: "12345678",
 *   passwordRecoveryKmsKeyArn: "arn:aws:kms:us-west-2:123456789012:key/fedcba98-7654-3210-fedc-ba9876543210",
 *   s3BucketName: "wickr-dr-bucket-123456789012"
 * };
 * const command = new PutServerlessDataRetentionResourcesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   message: "Serverless resources updated successfully"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class PutServerlessDataRetentionResourcesCommand extends command<PutServerlessDataRetentionResourcesCommandInput, PutServerlessDataRetentionResourcesCommandOutput>(
  _ep0,
  _mw0,
  "PutServerlessDataRetentionResources",
  PutServerlessDataRetentionResources$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutServerlessDataRetentionResourcesRequest;
      output: PutServerlessDataRetentionResourcesResponse;
    };
    sdk: {
      input: PutServerlessDataRetentionResourcesCommandInput;
      output: PutServerlessDataRetentionResourcesCommandOutput;
    };
  };
}
