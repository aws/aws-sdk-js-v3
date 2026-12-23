// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AssociateTermsRequest, AssociateTermsResponse } from "../models/models_0";
import { AssociateTerms$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AssociateTermsCommand}.
 */
export interface AssociateTermsCommandInput extends AssociateTermsRequest {}
/**
 * @public
 *
 * The output of {@link AssociateTermsCommand}.
 */
export interface AssociateTermsCommandOutput extends AssociateTermsResponse, __MetadataBearer {}

/**
 * Assigns a set of Amazon Cognito terms documents to an app client. The app client then displays links to those documents in the sign-up
 * page of managed login. You can assign one set of terms documents to multiple app clients and reuse a single set across your user pool.
 *
 * An app client displays one set of terms documents for each `TermsName`, for example one `terms-of-use` document and one
 * `privacy-policy` document. When the app client is already assigned another set with the same `TermsName`, this operation moves it to
 * the requested set in one step. The set that the app client left remains in your user pool, even when it has no other app clients. You
 * can assign it to app clients again, or delete it.
 *
 * When the `TermsName` differs, the app client keeps its existing assignment and gains an additional one.
 *
 * When the app client is already assigned the requested terms documents, this operation changes nothing and returns the existing
 * assignment.
 *
 * You can assign a set of terms documents to a maximum of 100 app clients. For more information about quotas, see [Quotas in Amazon
 * Cognito](https://docs.aws.amazon.com/cognito/latest/developerguide/quotas.html).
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
 * import { CognitoIdentityProviderClient, AssociateTermsCommand } from "@aws-sdk/client-cognito-identity-provider"; // ES Modules import
 * // const { CognitoIdentityProviderClient, AssociateTermsCommand } = require("@aws-sdk/client-cognito-identity-provider"); // CommonJS import
 * // import type { CognitoIdentityProviderClientConfig } from "@aws-sdk/client-cognito-identity-provider";
 * const config = {}; // type is CognitoIdentityProviderClientConfig
 * const client = new CognitoIdentityProviderClient(config);
 * const input = { // AssociateTermsRequest
 *   UserPoolId: "STRING_VALUE", // required
 *   TermsId: "STRING_VALUE", // required
 *   ClientId: "STRING_VALUE", // required
 * };
 * const command = new AssociateTermsCommand(input);
 * const response = await client.send(command);
 * // { // AssociateTermsResponse
 * //   TermsAssociation: { // TermsAssociationType
 * //     UserPoolId: "STRING_VALUE", // required
 * //     TermsId: "STRING_VALUE", // required
 * //     ClientId: "STRING_VALUE", // required
 * //     CreationDate: new Date("TIMESTAMP"), // required
 * //   },
 * // };
 *
 * ```
 *
 * @param AssociateTermsCommandInput - {@link AssociateTermsCommandInput}
 * @returns {@link AssociateTermsCommandOutput}
 * @see {@link AssociateTermsCommandInput} for command's `input` shape.
 * @see {@link AssociateTermsCommandOutput} for command's `response` shape.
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
export class AssociateTermsCommand extends command<AssociateTermsCommandInput, AssociateTermsCommandOutput>(
  _ep0,
  _mw0,
  "AssociateTerms",
  AssociateTerms$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AssociateTermsRequest;
      output: AssociateTermsResponse;
    };
    sdk: {
      input: AssociateTermsCommandInput;
      output: AssociateTermsCommandOutput;
    };
  };
}
