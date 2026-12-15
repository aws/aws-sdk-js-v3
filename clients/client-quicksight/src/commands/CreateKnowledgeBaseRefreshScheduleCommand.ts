// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  CreateKnowledgeBaseRefreshScheduleRequest,
  CreateKnowledgeBaseRefreshScheduleResponse,
} from "../models/models_3";
import { CreateKnowledgeBaseRefreshSchedule$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateKnowledgeBaseRefreshScheduleCommand}.
 */
export interface CreateKnowledgeBaseRefreshScheduleCommandInput extends CreateKnowledgeBaseRefreshScheduleRequest {}
/**
 * @public
 *
 * The output of {@link CreateKnowledgeBaseRefreshScheduleCommand}.
 */
export interface CreateKnowledgeBaseRefreshScheduleCommandOutput extends CreateKnowledgeBaseRefreshScheduleResponse, __MetadataBearer {}

/**
 * Creates a schedule that periodically refreshes an Amazon Quick Sight knowledge base at the frequency that you specify.
 *
 * A knowledge base can have only one refresh schedule. If the knowledge base already has a refresh schedule, the request fails with a
 * `LimitExceededException`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { QuickSightClient, CreateKnowledgeBaseRefreshScheduleCommand } from "@aws-sdk/client-quicksight"; // ES Modules import
 * // const { QuickSightClient, CreateKnowledgeBaseRefreshScheduleCommand } = require("@aws-sdk/client-quicksight"); // CommonJS import
 * // import type { QuickSightClientConfig } from "@aws-sdk/client-quicksight";
 * const config = {}; // type is QuickSightClientConfig
 * const client = new QuickSightClient(config);
 * const input = { // CreateKnowledgeBaseRefreshScheduleRequest
 *   AwsAccountId: "STRING_VALUE", // required
 *   KnowledgeBaseId: "STRING_VALUE", // required
 *   ScheduleId: "STRING_VALUE", // required
 *   ScheduleFrequency: { // KnowledgeBaseRefreshFrequency
 *     Interval: "DAILY" || "WEEKLY" || "MONTHLY" || "HOURLY", // required
 *     RefreshOnDay: { // KnowledgeBaseScheduleRefreshOnEntity
 *       DayOfWeek: "SUNDAY" || "MONDAY" || "TUESDAY" || "WEDNESDAY" || "THURSDAY" || "FRIDAY" || "SATURDAY",
 *       DayOfMonth: "STRING_VALUE",
 *     },
 *   },
 *   StartTime: new Date("TIMESTAMP"),
 *   State: "ENABLED" || "DISABLED",
 * };
 * const command = new CreateKnowledgeBaseRefreshScheduleCommand(input);
 * const response = await client.send(command);
 * // { // CreateKnowledgeBaseRefreshScheduleResponse
 * //   ScheduleId: "STRING_VALUE", // required
 * //   KnowledgeBaseArn: "STRING_VALUE", // required
 * //   RequestId: "STRING_VALUE",
 * //   Status: Number("int"),
 * // };
 *
 * ```
 *
 * @param CreateKnowledgeBaseRefreshScheduleCommandInput - {@link CreateKnowledgeBaseRefreshScheduleCommandInput}
 * @returns {@link CreateKnowledgeBaseRefreshScheduleCommandOutput}
 * @see {@link CreateKnowledgeBaseRefreshScheduleCommandInput} for command's `input` shape.
 * @see {@link CreateKnowledgeBaseRefreshScheduleCommandOutput} for command's `response` shape.
 * @see {@link QuickSightClientResolvedConfig | config} for QuickSightClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have access to this item. The provided credentials couldn't be validated. You might not be authorized to carry out the
 * request. Make sure that your account is authorized to use the Amazon Quick Sight service, that your policies have the correct
 * permissions, and that you are using the correct credentials.
 *
 * @throws {@link InternalFailureException} (server fault)
 *
 * An internal failure occurred.
 *
 * @throws {@link InvalidParameterValueException} (client fault)
 *
 * One or more parameters has a value that isn't valid.
 *
 * @throws {@link InvalidRequestException} (client fault)
 *
 * You don't have this feature activated for your account. To fix this issue, contact Amazon Web Services support.
 *
 * @throws {@link LimitExceededException} (client fault)
 *
 * A limit is exceeded.
 *
 * @throws {@link PreconditionNotMetException} (client fault)
 *
 * One or more preconditions aren't met.
 *
 * @throws {@link ResourceExistsException} (client fault)
 *
 * The resource specified already exists.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * One or more resources can't be found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * Access is throttled.
 *
 * @throws {@link QuickSightServiceException}
 *
 * Base exception class for all service exceptions from QuickSight service.
 *
 * @public
 */
export class CreateKnowledgeBaseRefreshScheduleCommand extends command<CreateKnowledgeBaseRefreshScheduleCommandInput, CreateKnowledgeBaseRefreshScheduleCommandOutput>(
  _ep0,
  _mw0,
  "CreateKnowledgeBaseRefreshSchedule",
  CreateKnowledgeBaseRefreshSchedule$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateKnowledgeBaseRefreshScheduleRequest;
      output: CreateKnowledgeBaseRefreshScheduleResponse;
    };
    sdk: {
      input: CreateKnowledgeBaseRefreshScheduleCommandInput;
      output: CreateKnowledgeBaseRefreshScheduleCommandOutput;
    };
  };
}
