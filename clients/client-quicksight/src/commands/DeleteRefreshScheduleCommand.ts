// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteRefreshScheduleRequest, DeleteRefreshScheduleResponse } from "../models/models_4";
import { DeleteRefreshSchedule$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteRefreshScheduleCommand}.
 */
export interface DeleteRefreshScheduleCommandInput extends DeleteRefreshScheduleRequest {}
/**
 * @public
 *
 * The output of {@link DeleteRefreshScheduleCommand}.
 */
export interface DeleteRefreshScheduleCommandOutput extends DeleteRefreshScheduleResponse, __MetadataBearer {}

/**
 * Deletes a refresh schedule from a dataset.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { QuickSightClient, DeleteRefreshScheduleCommand } from "@aws-sdk/client-quicksight"; // ES Modules import
 * // const { QuickSightClient, DeleteRefreshScheduleCommand } = require("@aws-sdk/client-quicksight"); // CommonJS import
 * // import type { QuickSightClientConfig } from "@aws-sdk/client-quicksight";
 * const config = {}; // type is QuickSightClientConfig
 * const client = new QuickSightClient(config);
 * const input = { // DeleteRefreshScheduleRequest
 *   DataSetId: "STRING_VALUE", // required
 *   AwsAccountId: "STRING_VALUE", // required
 *   ScheduleId: "STRING_VALUE", // required
 * };
 * const command = new DeleteRefreshScheduleCommand(input);
 * const response = await client.send(command);
 * // { // DeleteRefreshScheduleResponse
 * //   Status: Number("int"),
 * //   RequestId: "STRING_VALUE",
 * //   ScheduleId: "STRING_VALUE",
 * //   Arn: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DeleteRefreshScheduleCommandInput - {@link DeleteRefreshScheduleCommandInput}
 * @returns {@link DeleteRefreshScheduleCommandOutput}
 * @see {@link DeleteRefreshScheduleCommandInput} for command's `input` shape.
 * @see {@link DeleteRefreshScheduleCommandOutput} for command's `response` shape.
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
 * @throws {@link LimitExceededException} (client fault)
 *
 * A limit is exceeded.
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
export class DeleteRefreshScheduleCommand extends command<DeleteRefreshScheduleCommandInput, DeleteRefreshScheduleCommandOutput>(
  _ep0,
  _mw0,
  "DeleteRefreshSchedule",
  DeleteRefreshSchedule$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteRefreshScheduleRequest;
      output: DeleteRefreshScheduleResponse;
    };
    sdk: {
      input: DeleteRefreshScheduleCommandInput;
      output: DeleteRefreshScheduleCommandOutput;
    };
  };
}
