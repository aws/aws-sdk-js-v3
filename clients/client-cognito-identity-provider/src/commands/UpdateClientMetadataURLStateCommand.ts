// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateClientMetadataURLStateRequest, UpdateClientMetadataURLStateResponse } from "../models/models_1";
import { UpdateClientMetadataURLState$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateClientMetadataURLStateCommand}.
 */
export interface UpdateClientMetadataURLStateCommandInput extends UpdateClientMetadataURLStateRequest {}
/**
 * @public
 *
 * The output of {@link UpdateClientMetadataURLStateCommand}.
 */
export interface UpdateClientMetadataURLStateCommandOutput extends UpdateClientMetadataURLStateResponse, __MetadataBearer {}

/**
 * Changes the cache state of a client metadata document URL for a client ID metadata document (CIMD) policy. Refresh a URL to make Amazon
 * Cognito retrieve the client metadata document again, or invalidate it to remove the cached document.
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
 * import { CognitoIdentityProviderClient, UpdateClientMetadataURLStateCommand } from "@aws-sdk/client-cognito-identity-provider"; // ES Modules import
 * // const { CognitoIdentityProviderClient, UpdateClientMetadataURLStateCommand } = require("@aws-sdk/client-cognito-identity-provider"); // CommonJS import
 * // import type { CognitoIdentityProviderClientConfig } from "@aws-sdk/client-cognito-identity-provider";
 * const config = {}; // type is CognitoIdentityProviderClientConfig
 * const client = new CognitoIdentityProviderClient(config);
 * const input = { // UpdateClientMetadataURLStateRequest
 *   UserPoolId: "STRING_VALUE", // required
 *   CIMDPolicyId: "STRING_VALUE", // required
 *   URL: "STRING_VALUE", // required
 *   Action: "REFRESH" || "INVALIDATE", // required
 * };
 * const command = new UpdateClientMetadataURLStateCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdateClientMetadataURLStateCommandInput - {@link UpdateClientMetadataURLStateCommandInput}
 * @returns {@link UpdateClientMetadataURLStateCommandOutput}
 * @see {@link UpdateClientMetadataURLStateCommandInput} for command's `input` shape.
 * @see {@link UpdateClientMetadataURLStateCommandOutput} for command's `response` shape.
 * @see {@link CognitoIdentityProviderClientResolvedConfig | config} for CognitoIdentityProviderClient's `config` shape.
 *
 * @throws {@link CachedCIMDURLDoesNotExistException} (client fault)
 *
 * This exception is thrown when Amazon Cognito doesn't have a cached client metadata document for the URL in the request.
 *
 * @throws {@link FeatureUnavailableInTierException} (client fault)
 *
 * This exception is thrown when a feature that you attempted to use or configure isn't included in your user pool's current feature plan.
 * This can occur when:
 *
 * - You configure a feature that your feature plan doesn't support.
 * - You make a request that uses a feature that requires a higher feature plan.
 *
 * To resolve this issue, upgrade your user pool to a feature plan that includes the feature.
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
export class UpdateClientMetadataURLStateCommand extends command<UpdateClientMetadataURLStateCommandInput, UpdateClientMetadataURLStateCommandOutput>(
  _ep0,
  _mw0,
  "UpdateClientMetadataURLState",
  UpdateClientMetadataURLState$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateClientMetadataURLStateRequest;
      output: {};
    };
    sdk: {
      input: UpdateClientMetadataURLStateCommandInput;
      output: UpdateClientMetadataURLStateCommandOutput;
    };
  };
}
