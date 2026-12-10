// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListAgreementsInput, ListAgreementsOutput } from "../models/models_0";
import { ListAgreements$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListAgreementsCommand}.
 */
export interface ListAgreementsCommandInput extends ListAgreementsInput {}
/**
 * @public
 *
 * The output of {@link ListAgreementsCommand}.
 */
export interface ListAgreementsCommandOutput extends ListAgreementsOutput, __MetadataBearer {}

/**
 * <p>Retrieves a paginated list of agreements. The response doesn't include the agreementUrl of each agreement. To retrieve the document, use GetAgreement. Use the nextToken parameter to retrieve additional results. You can filter by the agreementName and agreementStatus names.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EndUserMessagingClient, ListAgreementsCommand } from "@aws-sdk/client-endusermessaging"; // ES Modules import
 * // const { EndUserMessagingClient, ListAgreementsCommand } = require("@aws-sdk/client-endusermessaging"); // CommonJS import
 * // import type { EndUserMessagingClientConfig } from "@aws-sdk/client-endusermessaging";
 * const config = {}; // type is EndUserMessagingClientConfig
 * const client = new EndUserMessagingClient(config);
 * const input = { // ListAgreementsInput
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
 * const command = new ListAgreementsCommand(input);
 * const response = await client.send(command);
 * // { // ListAgreementsOutput
 * //   agreements: [ // AgreementList // required
 * //     { // Agreement
 * //       agreementName: "STRING_VALUE", // required
 * //       agreementVersion: "STRING_VALUE", // required
 * //       agreementUrl: "STRING_VALUE",
 * //       agreementStatus: "ACTIVE" || "INACTIVE" || "ARCHIVED", // required
 * //       archivedAt: new Date("TIMESTAMP"),
 * //       effectiveAt: new Date("TIMESTAMP"),
 * //       expiresAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListAgreementsCommandInput - {@link ListAgreementsCommandInput}
 * @returns {@link ListAgreementsCommandOutput}
 * @see {@link ListAgreementsCommandInput} for command's `input` shape.
 * @see {@link ListAgreementsCommandOutput} for command's `response` shape.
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
export class ListAgreementsCommand extends command<ListAgreementsCommandInput, ListAgreementsCommandOutput>(
  _ep0,
  _mw0,
  "ListAgreements",
  ListAgreements$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListAgreementsInput;
      output: ListAgreementsOutput;
    };
    sdk: {
      input: ListAgreementsCommandInput;
      output: ListAgreementsCommandOutput;
    };
  };
}
