// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AssociateManagedLoginBrandingRequest, AssociateManagedLoginBrandingResponse } from "../models/models_0";
import { AssociateManagedLoginBranding$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AssociateManagedLoginBrandingCommand}.
 */
export interface AssociateManagedLoginBrandingCommandInput extends AssociateManagedLoginBrandingRequest {}
/**
 * @public
 *
 * The output of {@link AssociateManagedLoginBrandingCommand}.
 */
export interface AssociateManagedLoginBrandingCommandOutput extends AssociateManagedLoginBrandingResponse, __MetadataBearer {}

/**
 * Assigns an Amazon Cognito managed login branding style to an app client. The app client then displays that style in managed login. You
 * can assign one style to multiple app clients and reuse a single style across your user pool.
 *
 * When the app client currently displays another style, this operation moves it to the requested style in one step, so that managed login
 * is never without a style. The style that the app client left remains in your user pool, even when it has no other app clients. You can
 * assign it to app clients again, or delete it.
 *
 * When the app client already displays the requested style, this operation changes nothing and returns the existing assignment.
 *
 * You can assign a style to a maximum of 100 app clients. For more information about quotas, see [Quotas in Amazon
 * Cognito](https://docs.aws.amazon.com/cognito/latest/developerguide/quotas.html).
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
 * import { CognitoIdentityProviderClient, AssociateManagedLoginBrandingCommand } from "@aws-sdk/client-cognito-identity-provider"; // ES Modules import
 * // const { CognitoIdentityProviderClient, AssociateManagedLoginBrandingCommand } = require("@aws-sdk/client-cognito-identity-provider"); // CommonJS import
 * // import type { CognitoIdentityProviderClientConfig } from "@aws-sdk/client-cognito-identity-provider";
 * const config = {}; // type is CognitoIdentityProviderClientConfig
 * const client = new CognitoIdentityProviderClient(config);
 * const input = { // AssociateManagedLoginBrandingRequest
 *   UserPoolId: "STRING_VALUE", // required
 *   ManagedLoginBrandingId: "STRING_VALUE", // required
 *   ClientId: "STRING_VALUE", // required
 * };
 * const command = new AssociateManagedLoginBrandingCommand(input);
 * const response = await client.send(command);
 * // { // AssociateManagedLoginBrandingResponse
 * //   ManagedLoginBrandingAssociation: { // ManagedLoginBrandingAssociationType
 * //     UserPoolId: "STRING_VALUE", // required
 * //     ManagedLoginBrandingId: "STRING_VALUE", // required
 * //     ClientId: "STRING_VALUE", // required
 * //     CreationDate: new Date("TIMESTAMP"), // required
 * //   },
 * // };
 *
 * ```
 *
 * @param AssociateManagedLoginBrandingCommandInput - {@link AssociateManagedLoginBrandingCommandInput}
 * @returns {@link AssociateManagedLoginBrandingCommandOutput}
 * @see {@link AssociateManagedLoginBrandingCommandInput} for command's `input` shape.
 * @see {@link AssociateManagedLoginBrandingCommandOutput} for command's `response` shape.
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
export class AssociateManagedLoginBrandingCommand extends command<AssociateManagedLoginBrandingCommandInput, AssociateManagedLoginBrandingCommandOutput>(
  _ep0,
  _mw0,
  "AssociateManagedLoginBranding",
  AssociateManagedLoginBranding$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AssociateManagedLoginBrandingRequest;
      output: AssociateManagedLoginBrandingResponse;
    };
    sdk: {
      input: AssociateManagedLoginBrandingCommandInput;
      output: AssociateManagedLoginBrandingCommandOutput;
    };
  };
}
