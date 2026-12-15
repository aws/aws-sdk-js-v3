// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListRecordsRequest, ListRecordsResponse } from "../models/models_0";
import { ListRecords$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListRecordsCommand}.
 */
export interface ListRecordsCommandInput extends ListRecordsRequest {}
/**
 * @public
 *
 * The output of {@link ListRecordsCommand}.
 */
export interface ListRecordsCommandOutput extends ListRecordsResponse, __MetadataBearer {}

/**
 * Gets paginated records, optionally changed after a particular sync count for a dataset and identity. With Amazon Cognito Sync, each
 * identity has access only to its own data. Thus, the credentials used to make this API call need to have access to the identity data.
 *
 * ListRecords can be called with temporary user credentials provided by Cognito Identity or with developer credentials. You should use
 * Cognito Identity credentials to make this API call.
 *
 *       &lt;examples&gt;
 *          &lt;example&gt;
 *             &lt;name&gt;ListRecords&lt;/name&gt;
 *             &lt;description&gt;The following examples have been edited for readability.&lt;/description&gt;
 *             &lt;request&gt;
 * POST / HTTP/1.1
 * CONTENT-TYPE: application/json
 * X-AMZN-REQUESTID: b3d2e31e-d6b7-4612-8e84-c9ba288dab5d
 * X-AMZ-TARGET: com.amazonaws.cognito.sync.model.AWSCognitoSyncService.ListRecords
 * HOST: cognito-sync.us-east-1.amazonaws.com:443
 * X-AMZ-DATE: 20141111T183230Z
 * AUTHORIZATION: AWS4-HMAC-SHA256 Credential=&lt;credential&gt;,
 * SignedHeaders=content-type;host;x-amz-date;x-amz-target;x-amzn-requestid, Signature=&lt;signature&gt;
 *
 * \{
 *     "Operation": "com.amazonaws.cognito.sync.model#ListRecords",
 *     "Service": "com.amazonaws.cognito.sync.model#AWSCognitoSyncService",
 *     "Input":
 *     \{
 *         "IdentityPoolId": "IDENTITY_POOL_ID",
 *         "IdentityId": "IDENTITY_ID",
 *         "DatasetName": "newDataSet"
 *     \}
 * \}
 *                &lt;/request&gt;
 *             &lt;response&gt;
 * 1.1 200 OK
 * x-amzn-requestid: b3d2e31e-d6b7-4612-8e84-c9ba288dab5d
 * content-type: application/json
 * content-length: 623
 * date: Tue, 11 Nov 2014 18:32:30 GMT
 *
 * \{
 *     "Output":
 *     \{
 *         "__type": "com.amazonaws.cognito.sync.model#ListRecordsResponse",
 *         "Count": 0,
 *         "DatasetDeletedAfterRequestedSyncCount": false,
 *         "DatasetExists": false,
 *         "DatasetSyncCount": 0,
 *         "LastModifiedBy": null,
 *         "MergedDatasetNames": null,
 *         "NextToken": null,
 *         "Records": [],
 *         "SyncSessionToken": "SYNC_SESSION_TOKEN"
 *     \},
 *     "Version": "1.0"
 * \}
 *                &lt;/response&gt;
 *          &lt;/example&gt;
 *       &lt;/examples&gt;
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CognitoSyncClient, ListRecordsCommand } from "@aws-sdk/client-cognito-sync"; // ES Modules import
 * // const { CognitoSyncClient, ListRecordsCommand } = require("@aws-sdk/client-cognito-sync"); // CommonJS import
 * // import type { CognitoSyncClientConfig } from "@aws-sdk/client-cognito-sync";
 * const config = {}; // type is CognitoSyncClientConfig
 * const client = new CognitoSyncClient(config);
 * const input = { // ListRecordsRequest
 *   IdentityPoolId: "STRING_VALUE", // required
 *   IdentityId: "STRING_VALUE", // required
 *   DatasetName: "STRING_VALUE", // required
 *   LastSyncCount: Number("long"),
 *   NextToken: "STRING_VALUE",
 *   MaxResults: Number("int"),
 *   SyncSessionToken: "STRING_VALUE",
 * };
 * const command = new ListRecordsCommand(input);
 * const response = await client.send(command);
 * // { // ListRecordsResponse
 * //   Records: [ // RecordList
 * //     { // Record
 * //       Key: "STRING_VALUE",
 * //       Value: "STRING_VALUE",
 * //       SyncCount: Number("long"),
 * //       LastModifiedDate: new Date("TIMESTAMP"),
 * //       LastModifiedBy: "STRING_VALUE",
 * //       DeviceLastModifiedDate: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * //   Count: Number("int"),
 * //   DatasetSyncCount: Number("long"),
 * //   LastModifiedBy: "STRING_VALUE",
 * //   MergedDatasetNames: [ // MergedDatasetNameList
 * //     "STRING_VALUE",
 * //   ],
 * //   DatasetExists: true || false,
 * //   DatasetDeletedAfterRequestedSyncCount: true || false,
 * //   SyncSessionToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListRecordsCommandInput - {@link ListRecordsCommandInput}
 * @returns {@link ListRecordsCommandOutput}
 * @see {@link ListRecordsCommandInput} for command's `input` shape.
 * @see {@link ListRecordsCommandOutput} for command's `response` shape.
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
export class ListRecordsCommand extends command<ListRecordsCommandInput, ListRecordsCommandOutput>(
  _ep0,
  _mw0,
  "ListRecords",
  ListRecords$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListRecordsRequest;
      output: ListRecordsResponse;
    };
    sdk: {
      input: ListRecordsCommandInput;
      output: ListRecordsCommandOutput;
    };
  };
}
