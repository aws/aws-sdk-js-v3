// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateBillingPortalSessionRequest, CreateBillingPortalSessionResponse } from "../models/models_0";
import { CreateBillingPortalSession$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateBillingPortalSessionCommand}.
 */
export interface CreateBillingPortalSessionCommandInput extends CreateBillingPortalSessionRequest {}
/**
 * @public
 *
 * The output of {@link CreateBillingPortalSessionCommand}.
 */
export interface CreateBillingPortalSessionCommandOutput extends CreateBillingPortalSessionResponse, __MetadataBearer {}

/**
 * Opens the AWS App Monetization hosted customer billing portal for a user. This operation
 * returns the billing portal URL that your application redirects the user's browser to. No
 * state is persisted.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, CreateBillingPortalSessionCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, CreateBillingPortalSessionCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // CreateBillingPortalSessionRequest
 *   appId: "STRING_VALUE", // required
 *   userId: "STRING_VALUE", // required
 *   returnUrl: "STRING_VALUE", // required
 *   refreshUrl: "STRING_VALUE", // required
 *   sessionDurationSeconds: Number("int"),
 *   clientToken: "STRING_VALUE",
 *   scope: "sandbox" || "live", // required
 * };
 * const command = new CreateBillingPortalSessionCommand(input);
 * const response = await client.send(command);
 * // { // CreateBillingPortalSessionResponse
 * //   billingPortalUrl: "STRING_VALUE", // required
 * //   sessionToken: "STRING_VALUE",
 * //   expiresAt: new Date("TIMESTAMP"), // required
 * //   manageToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param CreateBillingPortalSessionCommandInput - {@link CreateBillingPortalSessionCommandInput}
 * @returns {@link CreateBillingPortalSessionCommandOutput}
 * @see {@link CreateBillingPortalSessionCommandInput} for command's `input` shape.
 * @see {@link CreateBillingPortalSessionCommandOutput} for command's `response` shape.
 * @see {@link AppMonetizationClientResolvedConfig | config} for AppMonetizationClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller does not have sufficient permission to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The referenced resource does not exist.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *  The request failed input validation.
 *
 * @throws {@link AppMonetizationServiceException}
 * <p>Base exception class for all service exceptions from AppMonetization service.</p>
 *
 *
 * @public
 */
export class CreateBillingPortalSessionCommand extends command<CreateBillingPortalSessionCommandInput, CreateBillingPortalSessionCommandOutput>(
  _ep0,
  _mw0,
  "CreateBillingPortalSession",
  CreateBillingPortalSession$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateBillingPortalSessionRequest;
      output: CreateBillingPortalSessionResponse;
    };
    sdk: {
      input: CreateBillingPortalSessionCommandInput;
      output: CreateBillingPortalSessionCommandOutput;
    };
  };
}
