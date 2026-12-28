// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { BatchDescribeGroupsRequest, BatchDescribeGroupsResponse } from "../models/models_0";
import { BatchDescribeGroups$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link BatchDescribeGroupsCommand}.
 */
export interface BatchDescribeGroupsCommandInput extends BatchDescribeGroupsRequest {}
/**
 * @public
 *
 * The output of {@link BatchDescribeGroupsCommand}.
 */
export interface BatchDescribeGroupsCommandOutput extends BatchDescribeGroupsResponse, __MetadataBearer {}

/**
 * Returns details for up to 50 groups in the external identity provider connected to your Kiro profile.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { KiroAdminClient, BatchDescribeGroupsCommand } from "@aws-sdk/client-kiro-admin"; // ES Modules import
 * // const { KiroAdminClient, BatchDescribeGroupsCommand } = require("@aws-sdk/client-kiro-admin"); // CommonJS import
 * // import type { KiroAdminClientConfig } from "@aws-sdk/client-kiro-admin";
 * const config = {}; // type is KiroAdminClientConfig
 * const client = new KiroAdminClient(config);
 * const input = { // BatchDescribeGroupsRequest
 *   profileArn: "STRING_VALUE", // required
 *   groupIds: [ // ExternalIds // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new BatchDescribeGroupsCommand(input);
 * const response = await client.send(command);
 * // { // BatchDescribeGroupsResponse
 * //   groups: [ // Groups // required
 * //     { // Group
 * //       groupId: "STRING_VALUE", // required
 * //       name: "STRING_VALUE",
 * //     },
 * //   ],
 * //   errors: [ // BatchDescribeGroupsErrors
 * //     { // BatchDescribeGroupsError
 * //       groupId: "STRING_VALUE", // required
 * //       code: "NOT_FOUND" || "INTERNAL_FAILURE", // required
 * //       message: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param BatchDescribeGroupsCommandInput - {@link BatchDescribeGroupsCommandInput}
 * @returns {@link BatchDescribeGroupsCommandOutput}
 * @see {@link BatchDescribeGroupsCommandInput} for command's `input` shape.
 * @see {@link BatchDescribeGroupsCommandOutput} for command's `response` shape.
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
 * @example Describe groups by ID
 * ```javascript
 * // Gets the details of groups in the external identity provider.
 * const input = {
 *   groupIds: [
 *     "b2c3d4e5-6789-01ab-cdef-444455556666"
 *   ],
 *   profileArn: "arn:aws:codewhisperer:us-east-1:111122223333:profile/EXAMPLE12345"
 * };
 * const command = new BatchDescribeGroupsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   errors:   [],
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
export class BatchDescribeGroupsCommand extends command<BatchDescribeGroupsCommandInput, BatchDescribeGroupsCommandOutput>(
  _ep0,
  _mw0,
  "BatchDescribeGroups",
  BatchDescribeGroups$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: BatchDescribeGroupsRequest;
      output: BatchDescribeGroupsResponse;
    };
    sdk: {
      input: BatchDescribeGroupsCommandInput;
      output: BatchDescribeGroupsCommandOutput;
    };
  };
}
