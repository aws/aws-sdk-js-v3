// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetPartnerAvailabilitySearchRequest, GetPartnerAvailabilitySearchResponse } from "../models/models_0";
import { GetPartnerAvailabilitySearch$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetPartnerAvailabilitySearchCommand}.
 */
export interface GetPartnerAvailabilitySearchCommandInput extends GetPartnerAvailabilitySearchRequest {}
/**
 * @public
 *
 * The output of {@link GetPartnerAvailabilitySearchCommand}.
 */
export interface GetPartnerAvailabilitySearchCommandOutput extends GetPartnerAvailabilitySearchResponse, __MetadataBearer {}

/**
 * Retrieves the status and results of a partner availability search started with StartPartnerAvailabilitySearch.
 *
 * Partners add results as they respond. While the search is still running, the response contains the results received so far.
 *
 * The search and its results remain available for 24 hours after the search starts.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { InterconnectClient, GetPartnerAvailabilitySearchCommand } from "@aws-sdk/client-interconnect"; // ES Modules import
 * // const { InterconnectClient, GetPartnerAvailabilitySearchCommand } = require("@aws-sdk/client-interconnect"); // CommonJS import
 * // import type { InterconnectClientConfig } from "@aws-sdk/client-interconnect";
 * const config = {}; // type is InterconnectClientConfig
 * const client = new InterconnectClient(config);
 * const input = { // GetPartnerAvailabilitySearchRequest
 *   searchIdentifier: "STRING_VALUE", // required
 * };
 * const command = new GetPartnerAvailabilitySearchCommand(input);
 * const response = await client.send(command);
 * // { // GetPartnerAvailabilitySearchResponse
 * //   metadata: { // PartnerAvailabilitySearchMetadata
 * //     id: "STRING_VALUE", // required
 * //     status: "PENDING" || "PARTIAL" || "COMPLETE" || "FAILED", // required
 * //     createdAt: new Date("TIMESTAMP"), // required
 * //     updatedAt: new Date("TIMESTAMP"), // required
 * //     address: { // Address
 * //       street: "STRING_VALUE", // required
 * //       addressNumber: "STRING_VALUE",
 * //       locality: "STRING_VALUE", // required
 * //       region: "STRING_VALUE", // required
 * //       postalCode: "STRING_VALUE", // required
 * //       country: "STRING_VALUE", // required
 * //     },
 * //   },
 * //   results: [ // PartnerAvailabilitySearchResultList // required
 * //     { // PartnerAvailabilitySearchResult
 * //       partnerId: "STRING_VALUE", // required
 * //       partnerName: "STRING_VALUE", // required
 * //       canonicalAddress: {
 * //         street: "STRING_VALUE", // required
 * //         addressNumber: "STRING_VALUE",
 * //         locality: "STRING_VALUE", // required
 * //         region: "STRING_VALUE", // required
 * //         postalCode: "STRING_VALUE", // required
 * //         country: "STRING_VALUE", // required
 * //       },
 * //       availableBandwidths: [ // BandwidthList // required
 * //         "STRING_VALUE",
 * //       ],
 * //       status: "STRING_VALUE", // required
 * //       estimatedInstallationTime: { // EstimatedInstallationTime
 * //         min: Number("int"), // required
 * //         max: Number("int"), // required
 * //         unit: "CALENDAR_DAYS" || "BUSINESS_DAYS" || "WEEKS", // required
 * //       },
 * //       portTypes: [ // PortTypeList
 * //         "STRING_VALUE",
 * //       ],
 * //       sla: Number("double"),
 * //       partnerPortal: "STRING_VALUE",
 * //       moreInformationUri: "STRING_VALUE",
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param GetPartnerAvailabilitySearchCommandInput - {@link GetPartnerAvailabilitySearchCommandInput}
 * @returns {@link GetPartnerAvailabilitySearchCommandOutput}
 * @see {@link GetPartnerAvailabilitySearchCommandInput} for command's `input` shape.
 * @see {@link GetPartnerAvailabilitySearchCommandOutput} for command's `response` shape.
 * @see {@link InterconnectClientResolvedConfig | config} for InterconnectClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The calling principal is not allowed to access the specified resource, or the resource does not exist.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request was denied due to a conflict.
 *
 * @throws {@link InterconnectClientException} (client fault)
 *
 * The request was denied due to incorrect client supplied parameters.
 *
 * @throws {@link InterconnectServerException} (server fault)
 *
 * The request resulted in an exception internal to the service.
 *
 * @throws {@link InterconnectValidationException} (client fault)
 *
 * The input fails to satisfy the constraints specified.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The request specifies a resource that does not exist on the server.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * The requested operation would result in the calling principal exceeding their allotted quota.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied due to request throttling.
 *
 * @throws {@link InterconnectServiceException}
 *
 * Base exception class for all service exceptions from Interconnect service.
 *
 * @public
 */
export class GetPartnerAvailabilitySearchCommand extends command<GetPartnerAvailabilitySearchCommandInput, GetPartnerAvailabilitySearchCommandOutput>(
  _ep0,
  _mw0,
  "GetPartnerAvailabilitySearch",
  GetPartnerAvailabilitySearch$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetPartnerAvailabilitySearchRequest;
      output: GetPartnerAvailabilitySearchResponse;
    };
    sdk: {
      input: GetPartnerAvailabilitySearchCommandInput;
      output: GetPartnerAvailabilitySearchCommandOutput;
    };
  };
}
