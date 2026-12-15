// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  GetServerlessDataRetentionResourcesRequest,
  GetServerlessDataRetentionResourcesResponse,
} from "../models/models_0";
import { GetServerlessDataRetentionResources$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetServerlessDataRetentionResourcesCommand}.
 */
export interface GetServerlessDataRetentionResourcesCommandInput extends GetServerlessDataRetentionResourcesRequest {}
/**
 * @public
 *
 * The output of {@link GetServerlessDataRetentionResourcesCommand}.
 */
export interface GetServerlessDataRetentionResourcesCommandOutput extends GetServerlessDataRetentionResourcesResponse, __MetadataBearer {}

/**
 * <p>Retrieves the serverless data retention resources configured for a Wickr network, including the Amazon S3 bucket and Amazon Web Services KMS keys.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WickrClient, GetServerlessDataRetentionResourcesCommand } from "@aws-sdk/client-wickr"; // ES Modules import
 * // const { WickrClient, GetServerlessDataRetentionResourcesCommand } = require("@aws-sdk/client-wickr"); // CommonJS import
 * // import type { WickrClientConfig } from "@aws-sdk/client-wickr";
 * const config = {}; // type is WickrClientConfig
 * const client = new WickrClient(config);
 * const input = { // GetServerlessDataRetentionResourcesRequest
 *   networkId: "STRING_VALUE", // required
 * };
 * const command = new GetServerlessDataRetentionResourcesCommand(input);
 * const response = await client.send(command);
 * // { // GetServerlessDataRetentionResourcesResponse
 * //   s3BucketName: "STRING_VALUE",
 * //   kmsKeyArn: "STRING_VALUE",
 * //   passwordRecoveryKmsKeyArn: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetServerlessDataRetentionResourcesCommandInput - {@link GetServerlessDataRetentionResourcesCommandInput}
 * @returns {@link GetServerlessDataRetentionResourcesCommandOutput}
 * @see {@link GetServerlessDataRetentionResourcesCommandInput} for command's `input` shape.
 * @see {@link GetServerlessDataRetentionResourcesCommandOutput} for command's `response` shape.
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
 * @example Get serverless data retention resources successfully
 * ```javascript
 * //
 * const input = {
 *   networkId: "12345678"
 * };
 * const command = new GetServerlessDataRetentionResourcesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   kmsKeyArn: "arn:aws:kms:us-west-2:123456789012:key/abcdef01-2345-6789-abcd-ef0123456789",
 *   passwordRecoveryKmsKeyArn: "arn:aws:kms:us-west-2:123456789012:key/fedcba98-7654-3210-fedc-ba9876543210",
 *   s3BucketName: "wickr-dr-bucket-123456789012"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetServerlessDataRetentionResourcesCommand extends command<GetServerlessDataRetentionResourcesCommandInput, GetServerlessDataRetentionResourcesCommandOutput>(
  _ep0,
  _mw0,
  "GetServerlessDataRetentionResources",
  GetServerlessDataRetentionResources$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetServerlessDataRetentionResourcesRequest;
      output: GetServerlessDataRetentionResourcesResponse;
    };
    sdk: {
      input: GetServerlessDataRetentionResourcesCommandInput;
      output: GetServerlessDataRetentionResourcesCommandOutput;
    };
  };
}
