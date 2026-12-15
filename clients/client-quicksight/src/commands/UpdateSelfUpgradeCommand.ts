// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateSelfUpgradeRequest, UpdateSelfUpgradeResponse } from "../models/models_5";
import { UpdateSelfUpgrade$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateSelfUpgradeCommand}.
 */
export interface UpdateSelfUpgradeCommandInput extends UpdateSelfUpgradeRequest {}
/**
 * @public
 *
 * The output of {@link UpdateSelfUpgradeCommand}.
 */
export interface UpdateSelfUpgradeCommandOutput extends UpdateSelfUpgradeResponse, __MetadataBearer {}

/**
 * Updates a self-upgrade request for a Quick user by approving, denying, or verifying the request.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { QuickSightClient, UpdateSelfUpgradeCommand } from "@aws-sdk/client-quicksight"; // ES Modules import
 * // const { QuickSightClient, UpdateSelfUpgradeCommand } = require("@aws-sdk/client-quicksight"); // CommonJS import
 * // import type { QuickSightClientConfig } from "@aws-sdk/client-quicksight";
 * const config = {}; // type is QuickSightClientConfig
 * const client = new QuickSightClient(config);
 * const input = { // UpdateSelfUpgradeRequest
 *   AwsAccountId: "STRING_VALUE", // required
 *   Namespace: "STRING_VALUE", // required
 *   UpgradeRequestId: "STRING_VALUE", // required
 *   Action: "APPROVE" || "DENY" || "VERIFY", // required
 * };
 * const command = new UpdateSelfUpgradeCommand(input);
 * const response = await client.send(command);
 * // { // UpdateSelfUpgradeResponse
 * //   SelfUpgradeRequestDetail: { // SelfUpgradeRequestDetail
 * //     UpgradeRequestId: "STRING_VALUE",
 * //     UserName: "STRING_VALUE",
 * //     OriginalRole: "ADMIN" || "AUTHOR" || "READER" || "RESTRICTED_AUTHOR" || "RESTRICTED_READER" || "ADMIN_PRO" || "AUTHOR_PRO" || "READER_PRO",
 * //     RequestedRole: "ADMIN" || "AUTHOR" || "READER" || "RESTRICTED_AUTHOR" || "RESTRICTED_READER" || "ADMIN_PRO" || "AUTHOR_PRO" || "READER_PRO",
 * //     RequestNote: "STRING_VALUE",
 * //     CreationTime: Number("long"),
 * //     RequestStatus: "PENDING" || "APPROVED" || "DENIED" || "UPDATE_FAILED" || "VERIFY_FAILED",
 * //     lastUpdateAttemptTime: Number("long"),
 * //     lastUpdateFailureReason: "STRING_VALUE",
 * //   },
 * //   RequestId: "STRING_VALUE",
 * //   Status: Number("int"),
 * // };
 *
 * ```
 *
 * @param UpdateSelfUpgradeCommandInput - {@link UpdateSelfUpgradeCommandInput}
 * @returns {@link UpdateSelfUpgradeCommandOutput}
 * @see {@link UpdateSelfUpgradeCommandInput} for command's `input` shape.
 * @see {@link UpdateSelfUpgradeCommandOutput} for command's `response` shape.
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
 * @throws {@link InvalidNextTokenException} (client fault)
 *
 * The `NextToken` value isn't valid.
 *
 * @throws {@link InvalidParameterValueException} (client fault)
 *
 * One or more parameters has a value that isn't valid.
 *
 * @throws {@link LimitExceededException} (client fault)
 *
 * A limit is exceeded.
 *
 * @throws {@link PreconditionNotMetException} (client fault)
 *
 * One or more preconditions aren't met.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * One or more resources can't be found.
 *
 * @throws {@link ResourceUnavailableException} (server fault)
 *
 * This resource is currently unavailable.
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
export class UpdateSelfUpgradeCommand extends command<UpdateSelfUpgradeCommandInput, UpdateSelfUpgradeCommandOutput>(
  _ep0,
  _mw0,
  "UpdateSelfUpgrade",
  UpdateSelfUpgrade$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateSelfUpgradeRequest;
      output: UpdateSelfUpgradeResponse;
    };
    sdk: {
      input: UpdateSelfUpgradeCommandInput;
      output: UpdateSelfUpgradeCommandOutput;
    };
  };
}
