// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DisassociateTermsRequest, DisassociateTermsResponse } from "../models/models_0";
import { DisassociateTerms$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DisassociateTermsCommand}.
 */
export interface DisassociateTermsCommandInput extends DisassociateTermsRequest {}
/**
 * @public
 *
 * The output of {@link DisassociateTermsCommand}.
 */
export interface DisassociateTermsCommandOutput extends DisassociateTermsResponse, __MetadataBearer {}

/**
 * Removes the assignment of a set of terms documents from an app client. The sign-up page of managed login for the app client stops
 * displaying links to those documents.
 *
 * The terms documents remain in your user pool, even when the requested app client was their last one. You can assign them to app clients
 * again, or delete them with .
 *
 * When the requested app client isn't assigned the requested terms documents, this operation changes nothing and succeeds. When the
 * requested terms documents don't exist, this operation returns a `ResourceNotFoundException` error.
 *
 * For more information, see [Terms
 * documents](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-managed-login.html#managed-login-terms-documents).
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
 * import { CognitoIdentityProviderClient, DisassociateTermsCommand } from "@aws-sdk/client-cognito-identity-provider"; // ES Modules import
 * // const { CognitoIdentityProviderClient, DisassociateTermsCommand } = require("@aws-sdk/client-cognito-identity-provider"); // CommonJS import
 * // import type { CognitoIdentityProviderClientConfig } from "@aws-sdk/client-cognito-identity-provider";
 * const config = {}; // type is CognitoIdentityProviderClientConfig
 * const client = new CognitoIdentityProviderClient(config);
 * const input = { // DisassociateTermsRequest
 *   UserPoolId: "STRING_VALUE", // required
 *   TermsId: "STRING_VALUE", // required
 *   ClientId: "STRING_VALUE", // required
 * };
 * const command = new DisassociateTermsCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DisassociateTermsCommandInput - {@link DisassociateTermsCommandInput}
 * @returns {@link DisassociateTermsCommandOutput}
 * @see {@link DisassociateTermsCommandInput} for command's `input` shape.
 * @see {@link DisassociateTermsCommandOutput} for command's `response` shape.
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
export class DisassociateTermsCommand extends command<DisassociateTermsCommandInput, DisassociateTermsCommandOutput>(
  _ep0,
  _mw0,
  "DisassociateTerms",
  DisassociateTerms$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DisassociateTermsRequest;
      output: {};
    };
    sdk: {
      input: DisassociateTermsCommandInput;
      output: DisassociateTermsCommandOutput;
    };
  };
}
