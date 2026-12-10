// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListAgreementAcceptancesInput, ListAgreementAcceptancesOutput } from "../models/models_0";
import { ListAgreementAcceptances$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListAgreementAcceptancesCommand}.
 */
export interface ListAgreementAcceptancesCommandInput extends ListAgreementAcceptancesInput {}
/**
 * @public
 *
 * The output of {@link ListAgreementAcceptancesCommand}.
 */
export interface ListAgreementAcceptancesCommandOutput extends ListAgreementAcceptancesOutput, __MetadataBearer {}

/**
 * <p>Retrieves a paginated list of the agreement acceptances in your account. The response doesn't include the agreements. Use the nextToken parameter to retrieve additional results. You can filter by the agreementName and acceptanceStatus names.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EndUserMessagingClient, ListAgreementAcceptancesCommand } from "@aws-sdk/client-endusermessaging"; // ES Modules import
 * // const { EndUserMessagingClient, ListAgreementAcceptancesCommand } = require("@aws-sdk/client-endusermessaging"); // CommonJS import
 * // import type { EndUserMessagingClientConfig } from "@aws-sdk/client-endusermessaging";
 * const config = {}; // type is EndUserMessagingClientConfig
 * const client = new EndUserMessagingClient(config);
 * const input = { // ListAgreementAcceptancesInput
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 *   filters: [ // FilterList
 *     { // Filter
 *       name: "STRING_VALUE", // required
 *       values: [ // FilterValueList // required
 *         "STRING_VALUE",
 *       ],
 *     },
 *   ],
 * };
 * const command = new ListAgreementAcceptancesCommand(input);
 * const response = await client.send(command);
 * // { // ListAgreementAcceptancesOutput
 * //   agreementAcceptances: [ // AgreementAcceptanceList // required
 * //     { // AgreementAcceptance
 * //       acceptanceId: "STRING_VALUE", // required
 * //       acceptanceArn: "STRING_VALUE", // required
 * //       accountId: "STRING_VALUE", // required
 * //       homeRegion: "STRING_VALUE",
 * //       acceptanceStatus: "ACCEPTED" || "WITHDRAWN" || "REVOKED", // required
 * //       agreementName: "STRING_VALUE", // required
 * //       acceptedAgreementVersion: "STRING_VALUE", // required
 * //       agreement: { // Agreement
 * //         agreementName: "STRING_VALUE", // required
 * //         agreementVersion: "STRING_VALUE", // required
 * //         agreementUrl: "STRING_VALUE",
 * //         agreementStatus: "ACTIVE" || "INACTIVE" || "ARCHIVED", // required
 * //         archivedAt: new Date("TIMESTAMP"),
 * //         effectiveAt: new Date("TIMESTAMP"),
 * //         expiresAt: new Date("TIMESTAMP"),
 * //       },
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //       updatedAt: new Date("TIMESTAMP"),
 * //       tags: [ // TagList
 * //         { // Tag
 * //           key: "STRING_VALUE", // required
 * //           value: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListAgreementAcceptancesCommandInput - {@link ListAgreementAcceptancesCommandInput}
 * @returns {@link ListAgreementAcceptancesCommandOutput}
 * @see {@link ListAgreementAcceptancesCommandInput} for command's `input` shape.
 * @see {@link ListAgreementAcceptancesCommandOutput} for command's `response` shape.
 * @see {@link EndUserMessagingClientResolvedConfig | config} for EndUserMessagingClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An unexpected error occurred during the processing of the request.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because it exceeded the allowed request rate.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input fails to satisfy the constraints specified by the service. Check your request parameters and retry the request.</p>
 *
 * @throws {@link EndUserMessagingServiceException}
 * <p>Base exception class for all service exceptions from EndUserMessaging service.</p>
 *
 *
 * @public
 */
export class ListAgreementAcceptancesCommand extends command<ListAgreementAcceptancesCommandInput, ListAgreementAcceptancesCommandOutput>(
  _ep0,
  _mw0,
  "ListAgreementAcceptances",
  ListAgreementAcceptances$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListAgreementAcceptancesInput;
      output: ListAgreementAcceptancesOutput;
    };
    sdk: {
      input: ListAgreementAcceptancesCommandInput;
      output: ListAgreementAcceptancesCommandOutput;
    };
  };
}
