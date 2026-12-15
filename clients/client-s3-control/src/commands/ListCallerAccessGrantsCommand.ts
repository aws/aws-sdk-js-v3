// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListCallerAccessGrantsRequest, ListCallerAccessGrantsResult } from "../models/models_0";
import { ListCallerAccessGrants$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListCallerAccessGrantsCommand}.
 */
export interface ListCallerAccessGrantsCommandInput extends ListCallerAccessGrantsRequest {}
/**
 * @public
 *
 * The output of {@link ListCallerAccessGrantsCommand}.
 */
export interface ListCallerAccessGrantsCommandOutput extends ListCallerAccessGrantsResult, __MetadataBearer {}

/**
 * Use this API to list the access grants that grant the caller access to Amazon S3 data through S3 Access Grants. The caller (grantee)
 * can be an Identity and Access Management (IAM) identity or a corporate directory identity from IAM Identity Center or IAM federation.
 * You must pass the Amazon Web Services account of the S3 data owner (grantor) in the request. By default, S3 Access Grants returns
 * grants from the instance of the Amazon Web Services account ID in the request. To return grants from all instances shared with the
 * caller's account through Amazon Web Services Resource Access Manager (RAM), set the `InstanceScope` parameter to `ALL`. You can,
 * optionally, narrow the results by `GrantScope`, using a fragment of the data's S3 path, and S3 Access Grants will return only the
 * grants with a path that contains the path fragment. You can also pass the `AllowedByApplication` filter in the request, which returns
 * only the grants authorized for applications, whether the application is the caller's Identity Center application or any other
 * application (`ALL`). For more information, see [List the caller's access
 * grants](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-grants-list-grants.html) in the *Amazon S3 User Guide*.
 *
 * For a corporate user, the results include grants for the IAM role, the user, and the user's groups. For users who sign in through IAM
 * federation, they also include grants for the user's attributes. S3 Access Grants denies the request if it can't find the user in IAM
 * Identity Center. This applies when your IAM identity provider is configured for [group-based
 * access](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_tip_federation_configure_group_access.html), or when your
 * IAM Identity Center instance uses the simplified experience.
 *
 * Some sessions come from IAM federation or from an IAM Identity Center instance that uses the simplified experience for trusted identity
 * propagation. The results for these sessions don't include grants with an application ARN, because those grants don't match them. For
 * these sessions, the `AllowedByApplication` filter doesn't change the results.
 *
 * - **Permissions**
 *
 *   You must have the `s3:ListCallerAccessGrants` permission to use this operation.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { S3ControlClient, ListCallerAccessGrantsCommand } from "@aws-sdk/client-s3-control"; // ES Modules import
 * // const { S3ControlClient, ListCallerAccessGrantsCommand } = require("@aws-sdk/client-s3-control"); // CommonJS import
 * // import type { S3ControlClientConfig } from "@aws-sdk/client-s3-control";
 * const config = {}; // type is S3ControlClientConfig
 * const client = new S3ControlClient(config);
 * const input = { // ListCallerAccessGrantsRequest
 *   AccountId: "STRING_VALUE",
 *   GrantScope: "STRING_VALUE",
 *   NextToken: "STRING_VALUE",
 *   MaxResults: Number("int"),
 *   AllowedByApplication: true || false,
 *   InstanceScope: "SELF" || "ALL",
 * };
 * const command = new ListCallerAccessGrantsCommand(input);
 * const response = await client.send(command);
 * // { // ListCallerAccessGrantsResult
 * //   NextToken: "STRING_VALUE",
 * //   CallerAccessGrantsList: [ // CallerAccessGrantsList
 * //     { // ListCallerAccessGrantsEntry
 * //       Permission: "READ" || "WRITE" || "READWRITE",
 * //       GrantScope: "STRING_VALUE",
 * //       ApplicationArn: "STRING_VALUE",
 * //       AccessGrantsInstanceArn: "STRING_VALUE",
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param ListCallerAccessGrantsCommandInput - {@link ListCallerAccessGrantsCommandInput}
 * @returns {@link ListCallerAccessGrantsCommandOutput}
 * @see {@link ListCallerAccessGrantsCommandInput} for command's `input` shape.
 * @see {@link ListCallerAccessGrantsCommandOutput} for command's `response` shape.
 * @see {@link S3ControlClientResolvedConfig | config} for S3ControlClient's `config` shape.
 *
 * @throws {@link S3ControlServiceException}
 *
 * Base exception class for all service exceptions from S3Control service.
 *
 * @public
 */
export class ListCallerAccessGrantsCommand extends command<ListCallerAccessGrantsCommandInput, ListCallerAccessGrantsCommandOutput>(
  _ep0,
  _mw0,
  "ListCallerAccessGrants",
  ListCallerAccessGrants$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListCallerAccessGrantsRequest;
      output: ListCallerAccessGrantsResult;
    };
    sdk: {
      input: ListCallerAccessGrantsCommandInput;
      output: ListCallerAccessGrantsCommandOutput;
    };
  };
}
