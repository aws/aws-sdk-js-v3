// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { BatchGetTaskInput, BatchGetTaskOutput } from "../models/models_0";
import { BatchGetTask$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link BatchGetTaskCommand}.
 */
export interface BatchGetTaskCommandInput extends BatchGetTaskInput {}
/**
 * @public
 *
 * The output of {@link BatchGetTaskCommand}.
 */
export interface BatchGetTaskCommandOutput extends BatchGetTaskOutput, __MetadataBearer {}

/**
 * <p>Retrieves multiple tasks in a single request. Use it instead of calling <code>GetTask</code> for each task. If the operation can't return a task, it lists the task in <code>errors</code> and still succeeds.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, BatchGetTaskCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, BatchGetTaskCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // BatchGetTaskInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   keys: [ // TaskKeyList // required
 *     { // TaskKey
 *       framework: "STRING_VALUE", // required
 *       frameworkVersion: "STRING_VALUE", // required
 *       controlId: "STRING_VALUE", // required
 *       taskId: "STRING_VALUE", // required
 *     },
 *   ],
 * };
 * const command = new BatchGetTaskCommand(input);
 * const response = await client.send(command);
 * // { // BatchGetTaskOutput
 * //   tasks: [ // TaskList // required
 * //     { // Task
 * //       environment: "STRING_VALUE", // required
 * //       project: "STRING_VALUE", // required
 * //       framework: "STRING_VALUE", // required
 * //       frameworkVersion: "STRING_VALUE", // required
 * //       controlId: "STRING_VALUE", // required
 * //       taskId: "STRING_VALUE", // required
 * //       title: "STRING_VALUE", // required
 * //       description: "STRING_VALUE",
 * //       status: "OPEN" || "PENDING" || "COMPLETED" || "CANCELLED", // required
 * //       createdBy: "STRING_VALUE",
 * //       dueAt: new Date("TIMESTAMP"),
 * //       priority: "HIGH" || "MEDIUM" || "LOW",
 * //       createdAt: new Date("TIMESTAMP"),
 * //       updatedAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   errors: [ // BatchGetTaskErrorList // required
 * //     { // BatchGetTaskError
 * //       key: { // TaskKey
 * //         framework: "STRING_VALUE", // required
 * //         frameworkVersion: "STRING_VALUE", // required
 * //         controlId: "STRING_VALUE", // required
 * //         taskId: "STRING_VALUE", // required
 * //       },
 * //       code: "STRING_VALUE", // required
 * //       message: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param BatchGetTaskCommandInput - {@link BatchGetTaskCommandInput}
 * @returns {@link BatchGetTaskCommandOutput}
 * @see {@link BatchGetTaskCommandInput} for command's `input` shape.
 * @see {@link BatchGetTaskCommandOutput} for command's `response` shape.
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
 * @example Get multiple tasks
 * ```javascript
 * // Retrieves several payments-prod PCI-DSS remediation tasks in one request instead of calling GetTask for each.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   keys: [
 *     {
 *       controlId: "8.2.1",
 *       framework: "AWS:PCI-DSS",
 *       frameworkVersion: "4",
 *       taskId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE66666"
 *     },
 *     {
 *       controlId: "8.2.1",
 *       framework: "AWS:PCI-DSS",
 *       frameworkVersion: "4",
 *       taskId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE88888"
 *     }
 *   ],
 *   project: "payments-prod"
 * };
 * const command = new BatchGetTaskCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   errors:   [],
 *   tasks: [
 *     {
 *       controlId: "8.2.1",
 *       createdAt: "2026-03-14T09:30:00Z",
 *       createdBy: "Assurance",
 *       description: "Replace the shared payments-prod database account with per-user IDs so every user is assigned a unique ID before access is granted.",
 *       dueAt: "2026-03-21T09:30:00Z",
 *       environment: "a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *       framework: "AWS:PCI-DSS",
 *       frameworkVersion: "4",
 *       priority: "HIGH",
 *       project: "payments-prod",
 *       status: "COMPLETED",
 *       taskId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE66666",
 *       title: "Assign unique user IDs for payments-prod database access",
 *       updatedAt: "2026-03-15T14:45:00Z"
 *     },
 *     {
 *       controlId: "8.2.1",
 *       createdAt: "2026-03-14T09:35:00Z",
 *       createdBy: "Assurance",
 *       description: "Document the payments-prod unique user ID standard so the PCI-DSS control has supporting evidence.",
 *       dueAt: "2026-03-28T09:30:00Z",
 *       environment: "a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *       framework: "AWS:PCI-DSS",
 *       frameworkVersion: "4",
 *       priority: "MEDIUM",
 *       project: "payments-prod",
 *       status: "OPEN",
 *       taskId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE88888",
 *       title: "Document the payments-prod unique user ID standard for PCI-DSS 8.2.1",
 *       updatedAt: "2026-03-14T09:35:00Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class BatchGetTaskCommand extends command<BatchGetTaskCommandInput, BatchGetTaskCommandOutput>(
  _ep0,
  _mw0,
  "BatchGetTask",
  BatchGetTask$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: BatchGetTaskInput;
      output: BatchGetTaskOutput;
    };
    sdk: {
      input: BatchGetTaskCommandInput;
      output: BatchGetTaskCommandOutput;
    };
  };
}
