// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DescribeIdentityPoolUsageRequest, DescribeIdentityPoolUsageResponse } from "../models/models_0";
import { DescribeIdentityPoolUsage$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeIdentityPoolUsageCommand}.
 */
export interface DescribeIdentityPoolUsageCommandInput extends DescribeIdentityPoolUsageRequest {}
/**
 * @public
 *
 * The output of {@link DescribeIdentityPoolUsageCommand}.
 */
export interface DescribeIdentityPoolUsageCommandOutput extends DescribeIdentityPoolUsageResponse, __MetadataBearer {}

/**
 * Gets usage details (for example, data storage) about a particular identity pool.
 *
 * This API can only be called with developer credentials. You cannot call this API with the temporary user credentials provided by
 * Cognito Identity.
 *
 *       &lt;examples&gt;
 *          &lt;example&gt;
 *             &lt;name&gt;DescribeIdentityPoolUsage&lt;/name&gt;
 *             &lt;description&gt;The following examples have been edited for readability.&lt;/description&gt;
 *             &lt;request&gt;
 * POST / HTTP/1.1
 * CONTENT-TYPE: application/json
 * X-AMZN-REQUESTID: 8dc0e749-c8cd-48bd-8520-da6be00d528b
 * X-AMZ-TARGET: com.amazonaws.cognito.sync.model.AWSCognitoSyncService.DescribeIdentityPoolUsage
 * HOST: cognito-sync.us-east-1.amazonaws.com:443
 * X-AMZ-DATE: 20141111T205737Z
 * AUTHORIZATION: AWS4-HMAC-SHA256 Credential=&lt;credential&gt;,
 * SignedHeaders=content-type;host;x-amz-date;x-amz-target;x-amzn-requestid, Signature=&lt;signature&gt;
 *
 * \{
 *     "Operation": "com.amazonaws.cognito.sync.model#DescribeIdentityPoolUsage",
 *     "Service": "com.amazonaws.cognito.sync.model#AWSCognitoSyncService",
 *     "Input":
 *     \{
 *         "IdentityPoolId": "IDENTITY_POOL_ID"
 *     \}
 * \}
 *                &lt;/request&gt;
 *             &lt;response&gt;
 * 1.1 200 OK
 * x-amzn-requestid: 8dc0e749-c8cd-48bd-8520-da6be00d528b
 * content-type: application/json
 * content-length: 271
 * date: Tue, 11 Nov 2014 20:57:37 GMT
 *
 * \{
 *     "Output":
 *     \{
 *         "__type": "com.amazonaws.cognito.sync.model#DescribeIdentityPoolUsageResponse",
 *         "IdentityPoolUsage":
 *         \{
 *             "DataStorage": 0,
 *             "IdentityPoolId": "IDENTITY_POOL_ID",
 *             "LastModifiedDate": 1.413231134115E9,
 *             "SyncSessionsCount": null
 *         \}
 *     \},
 *     "Version": "1.0"
 * \}
 *                &lt;/response&gt;
 *          &lt;/example&gt;
 *       &lt;/examples&gt;
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CognitoSyncClient, DescribeIdentityPoolUsageCommand } from "@aws-sdk/client-cognito-sync"; // ES Modules import
 * // const { CognitoSyncClient, DescribeIdentityPoolUsageCommand } = require("@aws-sdk/client-cognito-sync"); // CommonJS import
 * // import type { CognitoSyncClientConfig } from "@aws-sdk/client-cognito-sync";
 * const config = {}; // type is CognitoSyncClientConfig
 * const client = new CognitoSyncClient(config);
 * const input = { // DescribeIdentityPoolUsageRequest
 *   IdentityPoolId: "STRING_VALUE", // required
 * };
 * const command = new DescribeIdentityPoolUsageCommand(input);
 * const response = await client.send(command);
 * // { // DescribeIdentityPoolUsageResponse
 * //   IdentityPoolUsage: { // IdentityPoolUsage
 * //     IdentityPoolId: "STRING_VALUE",
 * //     SyncSessionsCount: Number("long"),
 * //     DataStorage: Number("long"),
 * //     LastModifiedDate: new Date("TIMESTAMP"),
 * //   },
 * // };
 *
 * ```
 *
 * @param DescribeIdentityPoolUsageCommandInput - {@link DescribeIdentityPoolUsageCommandInput}
 * @returns {@link DescribeIdentityPoolUsageCommandOutput}
 * @see {@link DescribeIdentityPoolUsageCommandInput} for command's `input` shape.
 * @see {@link DescribeIdentityPoolUsageCommandOutput} for command's `response` shape.
 * @see {@link CognitoSyncClientResolvedConfig | config} for CognitoSyncClient's `config` shape.
 *
 * @throws {@link InternalErrorException} (server fault)
 *  Indicates an internal service
 *       error.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *  Thrown when a request parameter does not comply
 *       with the associated constraints.
 *
 * @throws {@link NotAuthorizedException} (client fault)
 *  Thrown when a user is not authorized to access the
 *       requested resource.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  Thrown if the resource doesn't
 *       exist.
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *  Thrown if the request is
 *       throttled.
 *
 * @throws {@link CognitoSyncServiceException}
 *
 * Base exception class for all service exceptions from CognitoSync service.
 *
 * @public
 */
export class DescribeIdentityPoolUsageCommand extends command<DescribeIdentityPoolUsageCommandInput, DescribeIdentityPoolUsageCommandOutput>(
  _ep0,
  _mw0,
  "DescribeIdentityPoolUsage",
  DescribeIdentityPoolUsage$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeIdentityPoolUsageRequest;
      output: DescribeIdentityPoolUsageResponse;
    };
    sdk: {
      input: DescribeIdentityPoolUsageCommandInput;
      output: DescribeIdentityPoolUsageCommandOutput;
    };
  };
}
