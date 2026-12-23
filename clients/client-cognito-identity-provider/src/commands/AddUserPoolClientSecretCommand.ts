// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AddUserPoolClientSecretRequest, AddUserPoolClientSecretResponse } from "../models/models_0";
import { AddUserPoolClientSecret$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AddUserPoolClientSecretCommand}.
 */
export interface AddUserPoolClientSecretCommandInput extends AddUserPoolClientSecretRequest {}
/**
 * @public
 *
 * The output of {@link AddUserPoolClientSecretCommand}.
 */
export interface AddUserPoolClientSecretCommandOutput extends AddUserPoolClientSecretResponse, __MetadataBearer {}

/**
 * Creates a new client secret for an existing confidential user pool app client. Supports up to 2 active secrets per app client for
 * zero-downtime credential rotation workflows.
 *
 * `DescribeUserPoolClient` and `UpdateUserPoolClient` don't return secrets that you add with this operation.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CognitoIdentityProviderClient, AddUserPoolClientSecretCommand } from "@aws-sdk/client-cognito-identity-provider"; // ES Modules import
 * // const { CognitoIdentityProviderClient, AddUserPoolClientSecretCommand } = require("@aws-sdk/client-cognito-identity-provider"); // CommonJS import
 * // import type { CognitoIdentityProviderClientConfig } from "@aws-sdk/client-cognito-identity-provider";
 * const config = {}; // type is CognitoIdentityProviderClientConfig
 * const client = new CognitoIdentityProviderClient(config);
 * const input = { // AddUserPoolClientSecretRequest
 *   UserPoolId: "STRING_VALUE", // required
 *   ClientId: "STRING_VALUE", // required
 *   ClientSecret: "STRING_VALUE",
 * };
 * const command = new AddUserPoolClientSecretCommand(input);
 * const response = await client.send(command);
 * // { // AddUserPoolClientSecretResponse
 * //   ClientSecretDescriptor: { // ClientSecretDescriptorType
 * //     ClientSecretId: "STRING_VALUE",
 * //     ClientSecretValue: "STRING_VALUE",
 * //     ClientSecretCreateDate: new Date("TIMESTAMP"),
 * //   },
 * // };
 *
 * ```
 *
 * @param AddUserPoolClientSecretCommandInput - {@link AddUserPoolClientSecretCommandInput}
 * @returns {@link AddUserPoolClientSecretCommandOutput}
 * @see {@link AddUserPoolClientSecretCommandInput} for command's `input` shape.
 * @see {@link AddUserPoolClientSecretCommandOutput} for command's `response` shape.
 * @see {@link CognitoIdentityProviderClientResolvedConfig | config} for CognitoIdentityProviderClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * This exception is thrown when you don't have sufficient permissions to perform the requested operation.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * This exception is thrown when Amazon Cognito encounters an internal server error.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *
 * This exception is thrown when the Amazon Cognito service encounters an invalid parameter.
 *
 * @throws {@link LimitExceededException} (client fault)
 *
 * This exception is thrown when a user exceeds the limit for a requested Amazon Web Services resource.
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
export class AddUserPoolClientSecretCommand extends command<AddUserPoolClientSecretCommandInput, AddUserPoolClientSecretCommandOutput>(
  _ep0,
  _mw0,
  "AddUserPoolClientSecret",
  AddUserPoolClientSecret$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AddUserPoolClientSecretRequest;
      output: AddUserPoolClientSecretResponse;
    };
    sdk: {
      input: AddUserPoolClientSecretCommandInput;
      output: AddUserPoolClientSecretCommandOutput;
    };
  };
}
