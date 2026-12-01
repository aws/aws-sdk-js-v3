// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListPermissionSetsInput, ListPermissionSetsOutput } from "../models/models_0";
import { ListPermissionSets$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListPermissionSetsCommand}.
 */
export interface ListPermissionSetsCommandInput extends ListPermissionSetsInput {}
/**
 * @public
 *
 * The output of {@link ListPermissionSetsCommand}.
 */
export interface ListPermissionSetsCommandOutput extends ListPermissionSetsOutput, __MetadataBearer {}

/**
 * <p>Lists permission sets for an environment.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListPermissionSetsCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListPermissionSetsCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListPermissionSetsInput
 *   environmentArn: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListPermissionSetsCommand(input);
 * const response = await client.send(command);
 * // { // ListPermissionSetsOutput
 * //   permissionSets: [ // PermissionSetSummaryList // required
 * //     { // PermissionSetSummary
 * //       permissionSetId: "STRING_VALUE", // required
 * //       name: "STRING_VALUE", // required
 * //       permissionCount: Number("int"), // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListPermissionSetsCommandInput - {@link ListPermissionSetsCommandInput}
 * @returns {@link ListPermissionSetsCommandOutput}
 * @see {@link ListPermissionSetsCommandInput} for command's `input` shape.
 * @see {@link ListPermissionSetsCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation.</p>
 *
 * @throws {@link AssuranceServiceException}
 * <p>Base exception class for all service exceptions from Assurance service.</p>
 *
 *
 * @example List permission sets
 * ```javascript
 * // Lists the permission sets defined in the environment to review who can be granted access during the PCI-DSS assessment.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111"
 * };
 * const command = new ListPermissionSetsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   permissionSets: [
 *     {
 *       name: "Payments Auditor",
 *       permissionCount: 2,
 *       permissionSetId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE88888"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListPermissionSetsCommand extends command<ListPermissionSetsCommandInput, ListPermissionSetsCommandOutput>(
  _ep0,
  _mw0,
  "ListPermissionSets",
  ListPermissionSets$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListPermissionSetsInput;
      output: ListPermissionSetsOutput;
    };
    sdk: {
      input: ListPermissionSetsCommandInput;
      output: ListPermissionSetsCommandOutput;
    };
  };
}
