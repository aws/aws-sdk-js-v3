// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAgreementInput, GetAgreementOutput } from "../models/models_0";
import { GetAgreement$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAgreementCommand}.
 */
export interface GetAgreementCommandInput extends GetAgreementInput {}
/**
 * @public
 *
 * The output of {@link GetAgreementCommand}.
 */
export interface GetAgreementCommandOutput extends GetAgreementOutput, __MetadataBearer {}

/**
 * <p>Retrieves an agreement, including a presigned URL for its document. If the agreement name or version doesn't exist, the operation returns a ValidationException. The operation also returns agreements that aren't active, so that you can preview upcoming features.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EndUserMessagingClient, GetAgreementCommand } from "@aws-sdk/client-endusermessaging"; // ES Modules import
 * // const { EndUserMessagingClient, GetAgreementCommand } = require("@aws-sdk/client-endusermessaging"); // CommonJS import
 * // import type { EndUserMessagingClientConfig } from "@aws-sdk/client-endusermessaging";
 * const config = {}; // type is EndUserMessagingClientConfig
 * const client = new EndUserMessagingClient(config);
 * const input = { // GetAgreementInput
 *   agreementName: "STRING_VALUE", // required
 *   agreementVersion: "STRING_VALUE",
 * };
 * const command = new GetAgreementCommand(input);
 * const response = await client.send(command);
 * // { // GetAgreementOutput
 * //   agreement: { // Agreement
 * //     agreementName: "STRING_VALUE", // required
 * //     agreementVersion: "STRING_VALUE", // required
 * //     agreementUrl: "STRING_VALUE",
 * //     agreementStatus: "ACTIVE" || "INACTIVE" || "ARCHIVED", // required
 * //     archivedAt: new Date("TIMESTAMP"),
 * //     effectiveAt: new Date("TIMESTAMP"),
 * //     expiresAt: new Date("TIMESTAMP"),
 * //   },
 * // };
 *
 * ```
 *
 * @param GetAgreementCommandInput - {@link GetAgreementCommandInput}
 * @returns {@link GetAgreementCommandOutput}
 * @see {@link GetAgreementCommandInput} for command's `input` shape.
 * @see {@link GetAgreementCommandOutput} for command's `response` shape.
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
export class GetAgreementCommand extends command<GetAgreementCommandInput, GetAgreementCommandOutput>(
  _ep0,
  _mw0,
  "GetAgreement",
  GetAgreement$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAgreementInput;
      output: GetAgreementOutput;
    };
    sdk: {
      input: GetAgreementCommandInput;
      output: GetAgreementCommandOutput;
    };
  };
}
