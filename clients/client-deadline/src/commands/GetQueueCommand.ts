// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetQueueRequest, GetQueueResponse } from "../models/models_0";
import { GetQueue$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetQueueCommand}.
 */
export interface GetQueueCommandInput extends GetQueueRequest {}
/**
 * @public
 *
 * The output of {@link GetQueueCommand}.
 */
export interface GetQueueCommandOutput extends GetQueueResponse, __MetadataBearer {}

/**
 * Gets a queue.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { DeadlineClient, GetQueueCommand } from "@aws-sdk/client-deadline"; // ES Modules import
 * // const { DeadlineClient, GetQueueCommand } = require("@aws-sdk/client-deadline"); // CommonJS import
 * // import type { DeadlineClientConfig } from "@aws-sdk/client-deadline";
 * const config = {}; // type is DeadlineClientConfig
 * const client = new DeadlineClient(config);
 * const input = { // GetQueueRequest
 *   farmId: "STRING_VALUE", // required
 *   queueId: "STRING_VALUE", // required
 * };
 * const command = new GetQueueCommand(input);
 * const response = await client.send(command);
 * // { // GetQueueResponse
 * //   farmId: "STRING_VALUE", // required
 * //   queueId: "STRING_VALUE", // required
 * //   displayName: "STRING_VALUE", // required
 * //   status: "IDLE" || "SCHEDULING" || "SCHEDULING_BLOCKED", // required
 * //   defaultBudgetAction: "NONE" || "STOP_SCHEDULING_AND_COMPLETE_TASKS" || "STOP_SCHEDULING_AND_CANCEL_TASKS", // required
 * //   blockedReason: "NO_BUDGET_CONFIGURED" || "BUDGET_THRESHOLD_REACHED",
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   createdBy: "STRING_VALUE", // required
 * //   updatedAt: new Date("TIMESTAMP"),
 * //   updatedBy: "STRING_VALUE",
 * //   description: "STRING_VALUE",
 * //   jobAttachmentSettings: { // JobAttachmentSettings
 * //     s3BucketName: "STRING_VALUE", // required
 * //     rootPrefix: "STRING_VALUE", // required
 * //     multiRegionSettings: { // MultiRegionJobAttachmentSettings
 * //       regions: [ // RegionalJobAttachmentSettings // required
 * //         { // RegionalJobAttachmentSetting
 * //           region: "STRING_VALUE", // required
 * //           s3BucketName: "STRING_VALUE", // required
 * //           rootPrefix: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //     },
 * //   },
 * //   roleArn: "STRING_VALUE",
 * //   requiredFileSystemLocationNames: [ // RequiredFileSystemLocationNames
 * //     "STRING_VALUE",
 * //   ],
 * //   allowedStorageProfileIds: [ // AllowedStorageProfileIds
 * //     "STRING_VALUE",
 * //   ],
 * //   jobRunAsUser: { // JobRunAsUser
 * //     posix: { // PosixUser
 * //       user: "STRING_VALUE", // required
 * //       group: "STRING_VALUE", // required
 * //     },
 * //     windows: { // WindowsUser
 * //       user: "STRING_VALUE", // required
 * //       passwordArn: "STRING_VALUE", // required
 * //     },
 * //     runAs: "QUEUE_CONFIGURED_USER" || "WORKER_AGENT_USER", // required
 * //   },
 * //   schedulingConfiguration: { // SchedulingConfiguration Union: only one key present
 * //     priorityFifo: {},
 * //     priorityBalanced: { // PriorityBalancedSchedulingConfiguration
 * //       renderingTaskBuffer: Number("int"),
 * //     },
 * //     weightedBalanced: { // WeightedBalancedSchedulingConfiguration
 * //       priorityWeight: Number("double"),
 * //       errorWeight: Number("double"),
 * //       submissionTimeWeight: Number("double"),
 * //       renderingTaskWeight: Number("double"),
 * //       renderingTaskBuffer: Number("int"),
 * //       maxPriorityOverride: { // SchedulingMaxPriorityOverride Union: only one key present
 * //         alwaysScheduleFirst: {},
 * //       },
 * //       minPriorityOverride: { // SchedulingMinPriorityOverride Union: only one key present
 * //         alwaysScheduleLast: {},
 * //       },
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param GetQueueCommandInput - {@link GetQueueCommandInput}
 * @returns {@link GetQueueCommandOutput}
 * @see {@link GetQueueCommandInput} for command's `input` shape.
 * @see {@link GetQueueCommandOutput} for command's `response` shape.
 * @see {@link DeadlineClientResolvedConfig | config} for DeadlineClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  You don't have permission to perform the action.
 *
 * @throws {@link InternalServerErrorException} (server fault)
 *  Deadline Cloud can't process your request right now. Try again later.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The requested resource can't be found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  Your request exceeded a request rate quota.
 *
 * @throws {@link ValidationException} (client fault)
 *  The request isn't valid. This can occur if your request contains malformed JSON or unsupported characters.
 *
 * @throws {@link DeadlineServiceException}
 * <p>Base exception class for all service exceptions from Deadline service.</p>
 *
 *
 * @public
 */
export class GetQueueCommand extends command<GetQueueCommandInput, GetQueueCommandOutput>(
  _ep0,
  _mw0,
  "GetQueue",
  GetQueue$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetQueueRequest;
      output: GetQueueResponse;
    };
    sdk: {
      input: GetQueueCommandInput;
      output: GetQueueCommandOutput;
    };
  };
}
