// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  RegisterServerlessDataRetentionPortfolioRequest,
  RegisterServerlessDataRetentionPortfolioResponse,
} from "../models/models_0";
import { RegisterServerlessDataRetentionPortfolio$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link RegisterServerlessDataRetentionPortfolioCommand}.
 */
export interface RegisterServerlessDataRetentionPortfolioCommandInput extends RegisterServerlessDataRetentionPortfolioRequest {}
/**
 * @public
 *
 * The output of {@link RegisterServerlessDataRetentionPortfolioCommand}.
 */
export interface RegisterServerlessDataRetentionPortfolioCommandOutput extends RegisterServerlessDataRetentionPortfolioResponse, __MetadataBearer {}

/**
 * <p>Registers a Wickr network for serverless data retention by associating the network with a Service Catalog portfolio, and returns the portfolio identifier.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WickrClient, RegisterServerlessDataRetentionPortfolioCommand } from "@aws-sdk/client-wickr"; // ES Modules import
 * // const { WickrClient, RegisterServerlessDataRetentionPortfolioCommand } = require("@aws-sdk/client-wickr"); // CommonJS import
 * // import type { WickrClientConfig } from "@aws-sdk/client-wickr";
 * const config = {}; // type is WickrClientConfig
 * const client = new WickrClient(config);
 * const input = { // RegisterServerlessDataRetentionPortfolioRequest
 *   networkId: "STRING_VALUE", // required
 * };
 * const command = new RegisterServerlessDataRetentionPortfolioCommand(input);
 * const response = await client.send(command);
 * // { // RegisterServerlessDataRetentionPortfolioResponse
 * //   portfolioId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param RegisterServerlessDataRetentionPortfolioCommandInput - {@link RegisterServerlessDataRetentionPortfolioCommandInput}
 * @returns {@link RegisterServerlessDataRetentionPortfolioCommandOutput}
 * @see {@link RegisterServerlessDataRetentionPortfolioCommandInput} for command's `input` shape.
 * @see {@link RegisterServerlessDataRetentionPortfolioCommandOutput} for command's `response` shape.
 * @see {@link WickrClientResolvedConfig | config} for WickrClient's `config` shape.
 *
 * @throws {@link BadRequestError} (client fault)
 *  <p>The request was invalid or malformed. This error occurs when the request parameters do not meet the API requirements, such as invalid field values, missing required parameters, or improperly formatted data.</p>
 *
 * @throws {@link ForbiddenError} (client fault)
 *  <p>Access to the requested resource is forbidden. This error occurs when the authenticated user does not have the necessary permissions to perform the requested operation, even though they are authenticated.</p>
 *
 * @throws {@link InternalServerError} (server fault)
 *  <p>An unexpected error occurred on the server while processing the request. This indicates a problem with the Wickr service itself rather than with the request. If this error persists, contact Amazon Web Services Support.</p>
 *
 * @throws {@link RateLimitError} (client fault)
 *  <p>The request was throttled because too many requests were sent in a short period of time. Wait a moment and retry the request. Consider implementing exponential backoff in your application.</p>
 *
 * @throws {@link ResourceNotFoundError} (client fault)
 *  <p>The requested resource could not be found. This error occurs when you try to access or modify a network, user, bot, security group, or other resource that doesn't exist or has been deleted.</p>
 *
 * @throws {@link UnauthorizedError} (client fault)
 *  <p>The request was not authenticated or the authentication credentials were invalid. This error occurs when the request lacks valid authentication credentials or the credentials have expired.</p>
 *
 * @throws {@link ValidationError} (client fault)
 *  <p>One or more fields in the request failed validation. This error provides detailed information about which fields were invalid and why, allowing you to correct the request and retry.</p>
 *
 * @throws {@link WickrServiceException}
 * <p>Base exception class for all service exceptions from Wickr service.</p>
 *
 *
 * @example Register customer AWS account to Service Catalog portfolio successfully
 * ```javascript
 * //
 * const input = {
 *   networkId: "12345678"
 * };
 * const command = new RegisterServerlessDataRetentionPortfolioCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   portfolioId: "portfolio-example123"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class RegisterServerlessDataRetentionPortfolioCommand extends command<RegisterServerlessDataRetentionPortfolioCommandInput, RegisterServerlessDataRetentionPortfolioCommandOutput>(
  _ep0,
  _mw0,
  "RegisterServerlessDataRetentionPortfolio",
  RegisterServerlessDataRetentionPortfolio$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RegisterServerlessDataRetentionPortfolioRequest;
      output: RegisterServerlessDataRetentionPortfolioResponse;
    };
    sdk: {
      input: RegisterServerlessDataRetentionPortfolioCommandInput;
      output: RegisterServerlessDataRetentionPortfolioCommandOutput;
    };
  };
}
