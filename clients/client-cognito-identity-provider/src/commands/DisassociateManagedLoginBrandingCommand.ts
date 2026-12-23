// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DisassociateManagedLoginBrandingRequest,
  DisassociateManagedLoginBrandingResponse,
} from "../models/models_0";
import { DisassociateManagedLoginBranding$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DisassociateManagedLoginBrandingCommand}.
 */
export interface DisassociateManagedLoginBrandingCommandInput extends DisassociateManagedLoginBrandingRequest {}
/**
 * @public
 *
 * The output of {@link DisassociateManagedLoginBrandingCommand}.
 */
export interface DisassociateManagedLoginBrandingCommandOutput extends DisassociateManagedLoginBrandingResponse, __MetadataBearer {}

/**
 * Removes the assignment of a managed login branding style from an app client. The app client then displays the default Amazon Cognito
 * style in managed login.
 *
 * The branding style remains in your user pool, even when the requested app client was its last one. You can assign it to app clients
 * again, or delete it with .
 *
 * When the requested app client doesn't display the requested style, this operation changes nothing and succeeds. When the requested
 * style doesn't exist, this operation returns a `ResourceNotFoundException` error.
 *
 * > **Note:**
 * >
 * > Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you
 * > must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.
 * >
 * > **Learn more**
 * >
 * > - [Signing Amazon Web Services API Requests](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html)
 * > - [Using the Amazon Cognito user pools API and user pool
 * >   endpoints](https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html)
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CognitoIdentityProviderClient, DisassociateManagedLoginBrandingCommand } from "@aws-sdk/client-cognito-identity-provider"; // ES Modules import
 * // const { CognitoIdentityProviderClient, DisassociateManagedLoginBrandingCommand } = require("@aws-sdk/client-cognito-identity-provider"); // CommonJS import
 * // import type { CognitoIdentityProviderClientConfig } from "@aws-sdk/client-cognito-identity-provider";
 * const config = {}; // type is CognitoIdentityProviderClientConfig
 * const client = new CognitoIdentityProviderClient(config);
 * const input = { // DisassociateManagedLoginBrandingRequest
 *   UserPoolId: "STRING_VALUE", // required
 *   ManagedLoginBrandingId: "STRING_VALUE", // required
 *   ClientId: "STRING_VALUE", // required
 * };
 * const command = new DisassociateManagedLoginBrandingCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DisassociateManagedLoginBrandingCommandInput - {@link DisassociateManagedLoginBrandingCommandInput}
 * @returns {@link DisassociateManagedLoginBrandingCommandOutput}
 * @see {@link DisassociateManagedLoginBrandingCommandInput} for command's `input` shape.
 * @see {@link DisassociateManagedLoginBrandingCommandOutput} for command's `response` shape.
 * @see {@link CognitoIdentityProviderClientResolvedConfig | config} for CognitoIdentityProviderClient's `config` shape.
 *
 * @throws {@link ConcurrentModificationException} (client fault)
 *
 * This exception is thrown if two or more modifications are happening concurrently.
 *
 * @throws {@link InternalErrorException} (server fault)
 *
 * This exception is thrown when Amazon Cognito encounters an internal error.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *
 * This exception is thrown when the Amazon Cognito service encounters an invalid parameter.
 *
 * @throws {@link NotAuthorizedException} (client fault)
 *
 * This exception is thrown when a user isn't authorized.
 *
 * @throws {@link OperationNotEnabledException} (client fault)
 *
 * This exception is thrown when an operation is not available in the current region or for the current user pool configuration. This can
 * occur when attempting to perform operations that are not supported in secondary replica regions.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * This exception is thrown when the Amazon Cognito service can't find the requested resource.
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *
 * This exception is thrown when the user has made too many requests for a given operation.
 *
 * @throws {@link CognitoIdentityProviderServiceException}
 *
 * Base exception class for all service exceptions from CognitoIdentityProvider service.
 *
 * @public
 */
export class DisassociateManagedLoginBrandingCommand extends command<DisassociateManagedLoginBrandingCommandInput, DisassociateManagedLoginBrandingCommandOutput>(
  _ep0,
  _mw0,
  "DisassociateManagedLoginBranding",
  DisassociateManagedLoginBranding$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DisassociateManagedLoginBrandingRequest;
      output: {};
    };
    sdk: {
      input: DisassociateManagedLoginBrandingCommandInput;
      output: DisassociateManagedLoginBrandingCommandOutput;
    };
  };
}
