// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListManagedLoginBrandingsRequest, ListManagedLoginBrandingsResponse } from "../models/models_1";
import { ListManagedLoginBrandings$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListManagedLoginBrandingsCommand}.
 */
export interface ListManagedLoginBrandingsCommandInput extends ListManagedLoginBrandingsRequest {}
/**
 * @public
 *
 * The output of {@link ListManagedLoginBrandingsCommand}.
 */
export interface ListManagedLoginBrandingsCommandOutput extends ListManagedLoginBrandingsResponse, __MetadataBearer {}

/**
 * Returns the managed login branding styles in a user pool, with a summary of each. Results are paginated. To retrieve additional
 * results, present the pagination token from the response in a new request with the same parameters.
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
 * import { CognitoIdentityProviderClient, ListManagedLoginBrandingsCommand } from "@aws-sdk/client-cognito-identity-provider"; // ES Modules import
 * // const { CognitoIdentityProviderClient, ListManagedLoginBrandingsCommand } = require("@aws-sdk/client-cognito-identity-provider"); // CommonJS import
 * // import type { CognitoIdentityProviderClientConfig } from "@aws-sdk/client-cognito-identity-provider";
 * const config = {}; // type is CognitoIdentityProviderClientConfig
 * const client = new CognitoIdentityProviderClient(config);
 * const input = { // ListManagedLoginBrandingsRequest
 *   UserPoolId: "STRING_VALUE", // required
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListManagedLoginBrandingsCommand(input);
 * const response = await client.send(command);
 * // { // ListManagedLoginBrandingsResponse
 * //   ManagedLoginBrandings: [ // ManagedLoginBrandingsDescriptionListType // required
 * //     { // ManagedLoginBrandingsDescriptionType
 * //       ManagedLoginBrandingId: "STRING_VALUE",
 * //       ManagedLoginBrandingName: "STRING_VALUE",
 * //       UserPoolId: "STRING_VALUE",
 * //       UseCognitoProvidedValues: true || false,
 * //       CreationDate: new Date("TIMESTAMP"),
 * //       LastModifiedDate: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListManagedLoginBrandingsCommandInput - {@link ListManagedLoginBrandingsCommandInput}
 * @returns {@link ListManagedLoginBrandingsCommandOutput}
 * @see {@link ListManagedLoginBrandingsCommandInput} for command's `input` shape.
 * @see {@link ListManagedLoginBrandingsCommandOutput} for command's `response` shape.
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
export class ListManagedLoginBrandingsCommand extends command<ListManagedLoginBrandingsCommandInput, ListManagedLoginBrandingsCommandOutput>(
  _ep0,
  _mw0,
  "ListManagedLoginBrandings",
  ListManagedLoginBrandings$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListManagedLoginBrandingsRequest;
      output: ListManagedLoginBrandingsResponse;
    };
    sdk: {
      input: ListManagedLoginBrandingsCommandInput;
      output: ListManagedLoginBrandingsCommandOutput;
    };
  };
}
