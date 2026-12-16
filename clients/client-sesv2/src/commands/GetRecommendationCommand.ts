// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetRecommendationRequest, GetRecommendationResponse } from "../models/models_0";
import { GetRecommendation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetRecommendationCommand}.
 */
export interface GetRecommendationCommandInput extends GetRecommendationRequest {}
/**
 * @public
 *
 * The output of {@link GetRecommendationCommand}.
 */
export interface GetRecommendationCommandOutput extends GetRecommendationResponse, __MetadataBearer {}

/**
 * Retrieves details about a recommendation for your Amazon SES account in the current Amazon Web Services Region.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SESv2Client, GetRecommendationCommand } from "@aws-sdk/client-sesv2"; // ES Modules import
 * // const { SESv2Client, GetRecommendationCommand } = require("@aws-sdk/client-sesv2"); // CommonJS import
 * // import type { SESv2ClientConfig } from "@aws-sdk/client-sesv2";
 * const config = {}; // type is SESv2ClientConfig
 * const client = new SESv2Client(config);
 * const input = { // GetRecommendationRequest
 *   RecommendationId: "STRING_VALUE", // required
 * };
 * const command = new GetRecommendationCommand(input);
 * const response = await client.send(command);
 * // { // GetRecommendationResponse
 * //   Recommendation: { // RecommendationDetails
 * //     RecommendationId: "STRING_VALUE", // required
 * //     Title: "STRING_VALUE",
 * //     ResourceArn: "STRING_VALUE",
 * //     Type: "DKIM" || "DMARC" || "SPF" || "BIMI" || "COMPLAINT" || "BOUNCE" || "FEEDBACK_3P" || "IP_LISTING",
 * //     Description: "STRING_VALUE",
 * //     Status: "OPEN" || "FIXED" || "PENDING_REVIEW" || "ACCEPTED" || "REJECTED" || "MONITORING" || "REVERTED", // required
 * //     Impact: "LOW" || "HIGH" || "NONE" || "MEDIUM" || "CRITICAL",
 * //     Vital: "READINESS" || "DELIVERY" || "ENGAGEMENT",
 * //     SuccessCondition: "STRING_VALUE",
 * //     CreatedTimestamp: new Date("TIMESTAMP"),
 * //     LastUpdatedTimestamp: new Date("TIMESTAMP"),
 * //     Action: { // RecommendationAction
 * //       Description: "STRING_VALUE", // required
 * //       ActionType: "SES_MANAGED" || "CUSTOMER_MANAGED", // required
 * //       Status: "PENDING" || "IN_PROGRESS" || "SUCCESS" || "FAILED", // required
 * //       Reversibility: "REVERSIBLE" || "NOT_REVERSIBLE",
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param GetRecommendationCommandInput - {@link GetRecommendationCommandInput}
 * @returns {@link GetRecommendationCommandOutput}
 * @see {@link GetRecommendationCommandInput} for command's `input` shape.
 * @see {@link GetRecommendationCommandOutput} for command's `response` shape.
 * @see {@link SESv2ClientResolvedConfig | config} for SESv2Client's `config` shape.
 *
 * @throws {@link BadRequestException} (client fault)
 *
 * The input you provided is invalid.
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
export class GetRecommendationCommand extends command<GetRecommendationCommandInput, GetRecommendationCommandOutput>(
  _ep0,
  _mw0,
  "GetRecommendation",
  GetRecommendation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetRecommendationRequest;
      output: GetRecommendationResponse;
    };
    sdk: {
      input: GetRecommendationCommandInput;
      output: GetRecommendationCommandOutput;
    };
  };
}
