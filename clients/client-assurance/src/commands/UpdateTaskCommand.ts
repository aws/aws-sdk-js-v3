// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateTaskInput, UpdateTaskOutput } from "../models/models_0";
import { UpdateTask$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateTaskCommand}.
 */
export interface UpdateTaskCommandInput extends UpdateTaskInput {}
/**
 * @public
 *
 * The output of {@link UpdateTaskCommand}.
 */
export interface UpdateTaskCommandOutput extends UpdateTaskOutput, __MetadataBearer {}

/**
 * Updates an existing task.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, UpdateTaskCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, UpdateTaskCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // UpdateTaskInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 *   assessmentId: "STRING_VALUE",
 *   taskId: "STRING_VALUE", // required
 *   status: "OPEN" || "PENDING" || "COMPLETED" || "CANCELLED",
 *   dueAt: new Date("TIMESTAMP"),
 *   priority: "HIGH" || "MEDIUM" || "LOW",
 * };
 * const command = new UpdateTaskCommand(input);
 * const response = await client.send(command);
 * // { // UpdateTaskOutput
 * //   task: { // Task
 * //     environment: "STRING_VALUE", // required
 * //     project: "STRING_VALUE", // required
 * //     framework: "STRING_VALUE", // required
 * //     frameworkVersion: "STRING_VALUE", // required
 * //     controlId: "STRING_VALUE", // required
 * //     taskId: "STRING_VALUE", // required
 * //     title: "STRING_VALUE", // required
 * //     description: "STRING_VALUE",
 * //     status: "OPEN" || "PENDING" || "COMPLETED" || "CANCELLED", // required
 * //     createdBy: "STRING_VALUE",
 * //     dueAt: new Date("TIMESTAMP"),
 * //     priority: "HIGH" || "MEDIUM" || "LOW",
 * //     createdAt: new Date("TIMESTAMP"),
 * //     updatedAt: new Date("TIMESTAMP"),
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateTaskCommandInput - {@link UpdateTaskCommandInput}
 * @returns {@link UpdateTaskCommandOutput}
 * @see {@link UpdateTaskCommandInput} for command's `input` shape.
 * @see {@link UpdateTaskCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated
 * but lacks permission to invoke the operation.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * A conflict occurred (for example, resource already exists).
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal server error occurred.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was throttled.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request failed validation.
 *
 * @throws {@link AssuranceServiceException}
 *
 * Base exception class for all service exceptions from Assurance service.
 *
 * @example Mark a task complete
 * ```javascript
 * // Marks the task complete after the payments team replaces the shared database account with per-user IDs.
 * const input = {
 *   controlId: "8.2.1",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   project: "payments-prod",
 *   status: "COMPLETED",
 *   taskId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE66666"
 * };
 * const command = new UpdateTaskCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   task: {
 *     controlId: "8.2.1",
 *     createdAt: "2026-03-14T09:30:00Z",
 *     createdBy: "Assurance",
 *     description: "Replace the shared payments-prod database account with per-user IDs so every user is assigned a unique ID before access is granted.",
 *     dueAt: "2026-03-21T09:30:00Z",
 *     environment: "a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *     framework: "AWS:PCI-DSS",
 *     frameworkVersion: "4",
 *     priority: "HIGH",
 *     project: "payments-prod",
 *     status: "COMPLETED",
 *     taskId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE66666",
 *     title: "Assign unique user IDs for payments-prod database access",
 *     updatedAt: "2026-03-15T14:45:00Z"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateTaskCommand extends command<UpdateTaskCommandInput, UpdateTaskCommandOutput>(
  _ep0,
  _mw0,
  "UpdateTask",
  UpdateTask$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateTaskInput;
      output: UpdateTaskOutput;
    };
    sdk: {
      input: UpdateTaskCommandInput;
      output: UpdateTaskCommandOutput;
    };
  };
}
