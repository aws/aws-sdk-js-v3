// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListGroupsRequest, ListGroupsResponse } from "../models/models_0";
import { ListGroups$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListGroupsCommand}.
 */
export interface ListGroupsCommandInput extends ListGroupsRequest {}
/**
 * @public
 *
 * The output of {@link ListGroupsCommand}.
 */
export interface ListGroupsCommandOutput extends ListGroupsResponse, __MetadataBearer {}

/**
 * Lists the groups in the external identity provider connected to your Kiro profile. Pass the ARN of
 * your credit pool instead of the profile ARN to list only the groups in the credit pool. For profiles
 * that use IAM Identity Center, use the Identity Store ListGroups operation instead.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { KiroAdminClient, ListGroupsCommand } from "@aws-sdk/client-kiro-admin"; // ES Modules import
 * // const { KiroAdminClient, ListGroupsCommand } = require("@aws-sdk/client-kiro-admin"); // CommonJS import
 * // import type { KiroAdminClientConfig } from "@aws-sdk/client-kiro-admin";
 * const config = {}; // type is KiroAdminClientConfig
 * const client = new KiroAdminClient(config);
 * const input = { // ListGroupsRequest
 *   profileArn: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListGroupsCommand(input);
 * const response = await client.send(command);
 * // { // ListGroupsResponse
 * //   groups: [ // Groups // required
 * //     { // Group
 * //       groupId: "STRING_VALUE", // required
 * //       name: "STRING_VALUE",
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListGroupsCommandInput - {@link ListGroupsCommandInput}
 * @returns {@link ListGroupsCommandOutput}
 * @see {@link ListGroupsCommandInput} for command's `input` shape.
 * @see {@link ListGroupsCommandOutput} for command's `response` shape.
 * @see {@link KiroAdminClientResolvedConfig | config} for KiroAdminClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  You don't have sufficient access to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The specified resource doesn't exist.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was denied because of request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *  The input fails to satisfy the constraints specified by the service.
 *
 * @throws {@link KiroAdminServiceException}
 *
 * Base exception class for all service exceptions from KiroAdmin service.
 *
 * @example List the groups in your identity provider
 * ```javascript
 * // Lists the groups in the external identity provider connected to a Kiro profile.
 * const input = {
 *   maxResults: 10,
 *   profileArn: "arn:aws:codewhisperer:us-east-1:111122223333:profile/EXAMPLE12345"
 * };
 * const command = new ListGroupsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   groups: [
 *     {
 *       groupId: "b2c3d4e5-6789-01ab-cdef-444455556666",
 *       name: "Engineering"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListGroupsCommand extends command<ListGroupsCommandInput, ListGroupsCommandOutput>(
  _ep0,
  _mw0,
  "ListGroups",
  ListGroups$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListGroupsRequest;
      output: ListGroupsResponse;
    };
    sdk: {
      input: ListGroupsCommandInput;
      output: ListGroupsCommandOutput;
    };
  };
}
