// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DescribeCapacityReservationCancellationQuotesRequest,
  DescribeCapacityReservationCancellationQuotesResult,
} from "../models/models_4";
import { DescribeCapacityReservationCancellationQuotes$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeCapacityReservationCancellationQuotesCommand}.
 */
export interface DescribeCapacityReservationCancellationQuotesCommandInput extends DescribeCapacityReservationCancellationQuotesRequest {}
/**
 * @public
 *
 * The output of {@link DescribeCapacityReservationCancellationQuotesCommand}.
 */
export interface DescribeCapacityReservationCancellationQuotesCommandOutput extends DescribeCapacityReservationCancellationQuotesResult, __MetadataBearer {}

/**
 * Describes one or more Capacity Reservation cancellation quotes. The results describe only the quotes that you have previously generated
 * by using the `CreateCapacityReservationCancellationQuote` action.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DescribeCapacityReservationCancellationQuotesCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DescribeCapacityReservationCancellationQuotesCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DescribeCapacityReservationCancellationQuotesRequest
 *   CapacityReservationCancellationQuoteIds: [ // CapacityReservationCancellationQuoteIdSet
 *     "STRING_VALUE",
 *   ],
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 *   DryRun: true || false,
 *   Filters: [ // FilterList
 *     { // Filter
 *       Name: "STRING_VALUE",
 *       Values: [ // ValueStringList
 *         "STRING_VALUE",
 *       ],
 *     },
 *   ],
 * };
 * const command = new DescribeCapacityReservationCancellationQuotesCommand(input);
 * const response = await client.send(command);
 * // { // DescribeCapacityReservationCancellationQuotesResult
 * //   CapacityReservationCancellationQuotes: [ // CapacityReservationCancellationQuoteResponseSet
 * //     { // CapacityReservationCancellationQuote
 * //       CapacityReservationCancellationQuoteId: "STRING_VALUE",
 * //       CapacityReservationId: "STRING_VALUE",
 * //       CreateTime: new Date("TIMESTAMP"),
 * //       ExpirationTime: new Date("TIMESTAMP"),
 * //       QuoteState: "pending" || "active" || "expired",
 * //       CurrentConfiguration: { // CapacityReservationConfiguration
 * //         InstanceCount: Number("int"),
 * //         ReservationState: "STRING_VALUE",
 * //       },
 * //       CancellationTerms: [ // CancellationTermsSet
 * //         { // CancellationTerms
 * //           CancellationType: "commitment-wind-down",
 * //           ReservationState: "STRING_VALUE",
 * //           CommittedInstanceCount: Number("int"),
 * //           ChargeCommitmentDurationHours: Number("long"),
 * //           ChargeEndDate: new Date("TIMESTAMP"),
 * //         },
 * //       ],
 * //       Tags: [ // TagList
 * //         { // Tag
 * //           Key: "STRING_VALUE",
 * //           Value: "STRING_VALUE",
 * //         },
 * //       ],
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeCapacityReservationCancellationQuotesCommandInput - {@link DescribeCapacityReservationCancellationQuotesCommandInput}
 * @returns {@link DescribeCapacityReservationCancellationQuotesCommandOutput}
 * @see {@link DescribeCapacityReservationCancellationQuotesCommandInput} for command's `input` shape.
 * @see {@link DescribeCapacityReservationCancellationQuotesCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 *
 * Base exception class for all service exceptions from EC2 service.
 *
 * @public
 */
export class DescribeCapacityReservationCancellationQuotesCommand extends command<DescribeCapacityReservationCancellationQuotesCommandInput, DescribeCapacityReservationCancellationQuotesCommandOutput>(
  _ep0,
  _mw0,
  "DescribeCapacityReservationCancellationQuotes",
  DescribeCapacityReservationCancellationQuotes$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeCapacityReservationCancellationQuotesRequest;
      output: DescribeCapacityReservationCancellationQuotesResult;
    };
    sdk: {
      input: DescribeCapacityReservationCancellationQuotesCommandInput;
      output: DescribeCapacityReservationCancellationQuotesCommandOutput;
    };
  };
}
