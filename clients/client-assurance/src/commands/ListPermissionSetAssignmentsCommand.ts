// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListPermissionSetAssignmentsInput, ListPermissionSetAssignmentsOutput } from "../models/models_0";
import { ListPermissionSetAssignments$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListPermissionSetAssignmentsCommand}.
 */
export interface ListPermissionSetAssignmentsCommandInput extends ListPermissionSetAssignmentsInput {}
/**
 * @public
 *
 * The output of {@link ListPermissionSetAssignmentsCommand}.
 */
export interface ListPermissionSetAssignmentsCommandOutput extends ListPermissionSetAssignmentsOutput, __MetadataBearer {}

/**
 * <p>Lists permission set assignments for an environment.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListPermissionSetAssignmentsCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListPermissionSetAssignmentsCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListPermissionSetAssignmentsInput
 *   environmentArn: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListPermissionSetAssignmentsCommand(input);
 * const response = await client.send(command);
 * // { // ListPermissionSetAssignmentsOutput
 * //   assignments: [ // PermissionSetAssignmentList // required
 * //     { // PermissionSetAssignment
 * //       assignmentId: "STRING_VALUE", // required
 * //       principalType: "USER" || "GROUP", // required
 * //       principalId: "STRING_VALUE", // required
 * //       permissionSetId: "STRING_VALUE", // required
 * //       scopeType: "ENVIRONMENT" || "PROJECT",
 * //       scopeId: "STRING_VALUE",
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListPermissionSetAssignmentsCommandInput - {@link ListPermissionSetAssignmentsCommandInput}
 * @returns {@link ListPermissionSetAssignmentsCommandOutput}
 * @see {@link ListPermissionSetAssignmentsCommandInput} for command's `input` shape.
 * @see {@link ListPermissionSetAssignmentsCommandOutput} for command's `response` shape.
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
 * @example List permission set assignments
 * ```javascript
 * // Lists the permission set assignments in the environment to audit who has access to the payments-prod project during the PCI-DSS assessment.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111"
 * };
 * const command = new ListPermissionSetAssignmentsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   assignments: [
 *     {
 *       assignmentId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE99999",
 *       createdAt: "2026-03-14T09:30:00Z",
 *       permissionSetId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE88888",
 *       principalId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE12345",
 *       principalType: "USER",
 *       scopeId: "payments-prod",
 *       scopeType: "PROJECT"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListPermissionSetAssignmentsCommand extends command<ListPermissionSetAssignmentsCommandInput, ListPermissionSetAssignmentsCommandOutput>(
  _ep0,
  _mw0,
  "ListPermissionSetAssignments",
  ListPermissionSetAssignments$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListPermissionSetAssignmentsInput;
      output: ListPermissionSetAssignmentsOutput;
    };
    sdk: {
      input: ListPermissionSetAssignmentsCommandInput;
      output: ListPermissionSetAssignmentsCommandOutput;
    };
  };
}
