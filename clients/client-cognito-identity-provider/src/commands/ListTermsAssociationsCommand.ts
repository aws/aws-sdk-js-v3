// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListTermsAssociationsRequest, ListTermsAssociationsResponse } from "../models/models_1";
import { ListTermsAssociations$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListTermsAssociationsCommand}.
 */
export interface ListTermsAssociationsCommandInput extends ListTermsAssociationsRequest {}
/**
 * @public
 *
 * The output of {@link ListTermsAssociationsCommand}.
 */
export interface ListTermsAssociationsCommandOutput extends ListTermsAssociationsResponse, __MetadataBearer {}

/**
 * Returns the app clients that display a set of terms documents. Results are paginated. To retrieve additional results, present the
 * pagination token from the response in a new request with the same parameters.
 *
 * A pagination token is bound to the user pool and the terms documents that you requested it with. To list the app clients of another set
 * of terms documents, start a new request without a pagination token.
 *
 * When the requested terms documents don't exist in the requested user pool, this operation returns a `ResourceNotFoundException` error.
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
 * import { CognitoIdentityProviderClient, ListTermsAssociationsCommand } from "@aws-sdk/client-cognito-identity-provider"; // ES Modules import
 * // const { CognitoIdentityProviderClient, ListTermsAssociationsCommand } = require("@aws-sdk/client-cognito-identity-provider"); // CommonJS import
 * // import type { CognitoIdentityProviderClientConfig } from "@aws-sdk/client-cognito-identity-provider";
 * const config = {}; // type is CognitoIdentityProviderClientConfig
 * const client = new CognitoIdentityProviderClient(config);
 * const input = { // ListTermsAssociationsRequest
 *   UserPoolId: "STRING_VALUE", // required
 *   TermsId: "STRING_VALUE", // required
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListTermsAssociationsCommand(input);
 * const response = await client.send(command);
 * // { // ListTermsAssociationsResponse
 * //   TermsAssociations: [ // TermsAssociationListType // required
 * //     { // TermsAssociationType
 * //       UserPoolId: "STRING_VALUE", // required
 * //       TermsId: "STRING_VALUE", // required
 * //       ClientId: "STRING_VALUE", // required
 * //       CreationDate: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListTermsAssociationsCommandInput - {@link ListTermsAssociationsCommandInput}
 * @returns {@link ListTermsAssociationsCommandOutput}
 * @see {@link ListTermsAssociationsCommandInput} for command's `input` shape.
 * @see {@link ListTermsAssociationsCommandOutput} for command's `response` shape.
 * @see {@link CognitoIdentityProviderClientResolvedConfig | config} for CognitoIdentityProviderClient's `config` shape.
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
export class ListTermsAssociationsCommand extends command<ListTermsAssociationsCommandInput, ListTermsAssociationsCommandOutput>(
  _ep0,
  _mw0,
  "ListTermsAssociations",
  ListTermsAssociations$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListTermsAssociationsRequest;
      output: ListTermsAssociationsResponse;
    };
    sdk: {
      input: ListTermsAssociationsCommandInput;
      output: ListTermsAssociationsCommandOutput;
    };
  };
}
