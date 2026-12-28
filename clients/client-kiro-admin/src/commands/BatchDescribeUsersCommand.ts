// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { BatchDescribeUsersRequest, BatchDescribeUsersResponse } from "../models/models_0";
import { BatchDescribeUsers$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link BatchDescribeUsersCommand}.
 */
export interface BatchDescribeUsersCommandInput extends BatchDescribeUsersRequest {}
/**
 * @public
 *
 * The output of {@link BatchDescribeUsersCommand}.
 */
export interface BatchDescribeUsersCommandOutput extends BatchDescribeUsersResponse, __MetadataBearer {}

/**
 * Returns details for up to 50 users in the external identity provider connected to your Kiro profile.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { KiroAdminClient, BatchDescribeUsersCommand } from "@aws-sdk/client-kiro-admin"; // ES Modules import
 * // const { KiroAdminClient, BatchDescribeUsersCommand } = require("@aws-sdk/client-kiro-admin"); // CommonJS import
 * // import type { KiroAdminClientConfig } from "@aws-sdk/client-kiro-admin";
 * const config = {}; // type is KiroAdminClientConfig
 * const client = new KiroAdminClient(config);
 * const input = { // BatchDescribeUsersRequest
 *   profileArn: "STRING_VALUE", // required
 *   userIds: [ // ExternalIds // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new BatchDescribeUsersCommand(input);
 * const response = await client.send(command);
 * // { // BatchDescribeUsersResponse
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
 * //   errors: [ // BatchDescribeUsersErrors
 * //     { // BatchDescribeUsersError
 * //       userId: "STRING_VALUE", // required
 * //       code: "NOT_FOUND" || "INTERNAL_FAILURE", // required
 * //       message: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param BatchDescribeUsersCommandInput - {@link BatchDescribeUsersCommandInput}
 * @returns {@link BatchDescribeUsersCommandOutput}
 * @see {@link BatchDescribeUsersCommandInput} for command's `input` shape.
 * @see {@link BatchDescribeUsersCommandOutput} for command's `response` shape.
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
 * @example Describe users by ID
 * ```javascript
 * // Gets the details of users in the external identity provider.
 * const input = {
 *   profileArn: "arn:aws:codewhisperer:us-east-1:111122223333:profile/EXAMPLE12345",
 *   userIds: [
 *     "a1b2c3d4-5678-90ab-cdef-111122223333"
 *   ]
 * };
 * const command = new BatchDescribeUsersCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   errors:   [],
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
export class BatchDescribeUsersCommand extends command<BatchDescribeUsersCommandInput, BatchDescribeUsersCommandOutput>(
  _ep0,
  _mw0,
  "BatchDescribeUsers",
  BatchDescribeUsers$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: BatchDescribeUsersRequest;
      output: BatchDescribeUsersResponse;
    };
    sdk: {
      input: BatchDescribeUsersCommandInput;
      output: BatchDescribeUsersCommandOutput;
    };
  };
}
