// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateRecommendationRequest, UpdateRecommendationResponse } from "../models/models_1";
import { UpdateRecommendation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateRecommendationCommand}.
 */
export interface UpdateRecommendationCommandInput extends UpdateRecommendationRequest {}
/**
 * @public
 *
 * The output of {@link UpdateRecommendationCommand}.
 */
export interface UpdateRecommendationCommandOutput extends UpdateRecommendationResponse, __MetadataBearer {}

/**
 * Records your decision on a recommendation in your Amazon SES account in the current Amazon Web Services Region. `ACCEPTED` lets Amazon
 * SES make the change that the recommendation's action describes. `REJECTED` declines the change.
 *
 * A successful response confirms that your decision is recorded. Action execution is asynchronous. Use `GetRecommendation` to check
 * progress. An action status of `SUCCESS` means the action completed. A recommendation status of `FIXED` means the success condition has
 * been met.
 *
 * Retry a failed request with the same decision. Repeating a recorded decision preserves it. Retrying `ACCEPTED` can resume action
 * execution.
 *
 * `ConflictException` indicates that the decision conflicts with the recommendation's current state. `BadRequestException` indicates a
 * request with no decision to record, because it omits the optional `Status`. `NotFoundException` indicates that the recommendation or
 * action is unavailable.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SESv2Client, UpdateRecommendationCommand } from "@aws-sdk/client-sesv2"; // ES Modules import
 * // const { SESv2Client, UpdateRecommendationCommand } = require("@aws-sdk/client-sesv2"); // CommonJS import
 * // import type { SESv2ClientConfig } from "@aws-sdk/client-sesv2";
 * const config = {}; // type is SESv2ClientConfig
 * const client = new SESv2Client(config);
 * const input = { // UpdateRecommendationRequest
 *   RecommendationId: "STRING_VALUE", // required
 *   Status: "ACCEPTED" || "REJECTED" || "REVERTED",
 * };
 * const command = new UpdateRecommendationCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdateRecommendationCommandInput - {@link UpdateRecommendationCommandInput}
 * @returns {@link UpdateRecommendationCommandOutput}
 * @see {@link UpdateRecommendationCommandInput} for command's `input` shape.
 * @see {@link UpdateRecommendationCommandOutput} for command's `response` shape.
 * @see {@link SESv2ClientResolvedConfig | config} for SESv2Client's `config` shape.
 *
 * @throws {@link BadRequestException} (client fault)
 *
 * The input you provided is invalid.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * If there is already an ongoing account details update under review.
 *
 * @throws {@link InternalServiceErrorException} (server fault)
 *
 * The request couldn't be processed because an error occurred with the Amazon SES API v2.
 *
 * @throws {@link NotFoundException} (client fault)
 *
 * The resource you attempted to access doesn't exist.
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *
 * Too many requests have been made to the operation.
 *
 * @throws {@link SESv2ServiceException}
 *
 * Base exception class for all service exceptions from SESv2 service.
 *
 * @public
 */
export class UpdateRecommendationCommand extends command<UpdateRecommendationCommandInput, UpdateRecommendationCommandOutput>(
  _ep0,
  _mw0,
  "UpdateRecommendation",
  UpdateRecommendation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateRecommendationRequest;
      output: {};
    };
    sdk: {
      input: UpdateRecommendationCommandInput;
      output: UpdateRecommendationCommandOutput;
    };
  };
}
