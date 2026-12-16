// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetHealthRequest, GetHealthResponse } from "../models/models_0";
import { GetHealth$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetHealthCommand}.
 */
export interface GetHealthCommandInput extends GetHealthRequest {}
/**
 * @public
 *
 * The output of {@link GetHealthCommand}.
 */
export interface GetHealthCommandOutput extends GetHealthResponse, __MetadataBearer {}

/**
 * Retrieves the health of your Amazon SES account in the current Amazon Web Services Region: a score out of 100, its status, and the
 * state of each vital. For each vital, the response lists the issues that lower its score and the recommendations that fix them.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SESv2Client, GetHealthCommand } from "@aws-sdk/client-sesv2"; // ES Modules import
 * // const { SESv2Client, GetHealthCommand } = require("@aws-sdk/client-sesv2"); // CommonJS import
 * // import type { SESv2ClientConfig } from "@aws-sdk/client-sesv2";
 * const config = {}; // type is SESv2ClientConfig
 * const client = new SESv2Client(config);
 * const input = {};
 * const command = new GetHealthCommand(input);
 * const response = await client.send(command);
 * // { // GetHealthResponse
 * //   Score: Number("int"),
 * //   Status: "HEALTHY" || "INFO" || "WARNING" || "INSUFFICIENT_DATA" || "DISABLED", // required
 * //   LastUpdatedTimestamp: new Date("TIMESTAMP"),
 * //   Vitals: [ // HealthVitalList // required
 * //     { // HealthVital
 * //       VitalName: "READINESS" || "DELIVERY" || "ENGAGEMENT", // required
 * //       Status: "HEALTHY" || "INFO" || "WARNING" || "INSUFFICIENT_DATA" || "DISABLED", // required
 * //       Reason: "PENDING" || "STALE" || "NOT_APPLICABLE" || "PROBATION" || "SHUTDOWN",
 * //       Score: Number("int"),
 * //       MaxScore: Number("int"),
 * //       Issues: [ // HealthIssueList // required
 * //         { // HealthIssue
 * //           Title: "STRING_VALUE", // required
 * //           Points: Number("int"), // required
 * //           RecommendationIds: [ // RecommendationIdList // required
 * //             "STRING_VALUE",
 * //           ],
 * //         },
 * //       ],
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param GetHealthCommandInput - {@link GetHealthCommandInput}
 * @returns {@link GetHealthCommandOutput}
 * @see {@link GetHealthCommandInput} for command's `input` shape.
 * @see {@link GetHealthCommandOutput} for command's `response` shape.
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
export class GetHealthCommand extends command<GetHealthCommandInput, GetHealthCommandOutput>(
  _ep0,
  _mw0,
  "GetHealth",
  GetHealth$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: {};
      output: GetHealthResponse;
    };
    sdk: {
      input: GetHealthCommandInput;
      output: GetHealthCommandOutput;
    };
  };
}
