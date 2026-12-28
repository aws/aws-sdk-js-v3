// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListUsersRequest, ListUsersResponse } from "../models/models_0";
import { ListUsers$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListUsersCommand}.
 */
export interface ListUsersCommandInput extends ListUsersRequest {}
/**
 * @public
 *
 * The output of {@link ListUsersCommand}.
 */
export interface ListUsersCommandOutput extends ListUsersResponse, __MetadataBearer {}

/**
 * Lists the users in the external identity provider connected to your Kiro profile. For profiles that
 * use IAM Identity Center, use the Identity Store ListUsers operation instead.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { KiroAdminClient, ListUsersCommand } from "@aws-sdk/client-kiro-admin"; // ES Modules import
 * // const { KiroAdminClient, ListUsersCommand } = require("@aws-sdk/client-kiro-admin"); // CommonJS import
 * // import type { KiroAdminClientConfig } from "@aws-sdk/client-kiro-admin";
 * const config = {}; // type is KiroAdminClientConfig
 * const client = new KiroAdminClient(config);
 * const input = { // ListUsersRequest
 *   profileArn: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListUsersCommand(input);
 * const response = await client.send(command);
 * // { // ListUsersResponse
 * //   users: [ // Users // required
 * //     { // User
 * //       userId: "STRING_VALUE", // required
 * //       name: "STRING_VALUE",
 * //       fullName: { // Name
 * //         familyName: "STRING_VALUE",
 * //         givenName: "STRING_VALUE",
 * //       },
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListUsersCommandInput - {@link ListUsersCommandInput}
 * @returns {@link ListUsersCommandOutput}
 * @see {@link ListUsersCommandInput} for command's `input` shape.
 * @see {@link ListUsersCommandOutput} for command's `response` shape.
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
 * @example List the users in your identity provider
 * ```javascript
 * // Lists the users in the external identity provider connected to a Kiro profile.
 * const input = {
 *   maxResults: 10,
 *   profileArn: "arn:aws:codewhisperer:us-east-1:111122223333:profile/EXAMPLE12345"
 * };
 * const command = new ListUsersCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   nextToken: "QUJDREVGR0g=",
 *   users: [
 *     {
 *       fullName: {
 *         familyName: "Major",
 *         givenName: "Mary"
 *       },
 *       name: "mmajor",
 *       userId: "a1b2c3d4-5678-90ab-cdef-111122223333"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListUsersCommand extends command<ListUsersCommandInput, ListUsersCommandOutput>(
  _ep0,
  _mw0,
  "ListUsers",
  ListUsers$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListUsersRequest;
      output: ListUsersResponse;
    };
    sdk: {
      input: ListUsersCommandInput;
      output: ListUsersCommandOutput;
    };
  };
}
