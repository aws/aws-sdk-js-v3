// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { Authorizer, UpdateAuthorizerRequest } from "../models/models_0";
import { UpdateAuthorizer$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateAuthorizerCommand}.
 */
export interface UpdateAuthorizerCommandInput extends UpdateAuthorizerRequest {}
/**
 * @public
 *
 * The output of {@link UpdateAuthorizerCommand}.
 */
export interface UpdateAuthorizerCommandOutput extends Authorizer, __MetadataBearer {}

/**
 * Updates an existing Authorizer resource. For a `JWT` authorizer, the only JWT patch operation is `replace` on the path
 * `/jwtConfiguration`. Its value is the complete configuration as a JSON string in the `JwtConfigurationInput` shape. This replaces the
 * entire configuration; nothing from the previous configuration is retained. A `replace` operation on the path `/type` is supported in
 * both directions.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { APIGatewayClient, UpdateAuthorizerCommand } from "@aws-sdk/client-api-gateway"; // ES Modules import
 * // const { APIGatewayClient, UpdateAuthorizerCommand } = require("@aws-sdk/client-api-gateway"); // CommonJS import
 * // import type { APIGatewayClientConfig } from "@aws-sdk/client-api-gateway";
 * const config = {}; // type is APIGatewayClientConfig
 * const client = new APIGatewayClient(config);
 * const input = { // UpdateAuthorizerRequest
 *   restApiId: "STRING_VALUE", // required
 *   authorizerId: "STRING_VALUE", // required
 *   patchOperations: [ // ListOfPatchOperation
 *     { // PatchOperation
 *       op: "add" || "remove" || "replace" || "move" || "copy" || "test",
 *       path: "STRING_VALUE",
 *       value: "STRING_VALUE",
 *       from: "STRING_VALUE",
 *     },
 *   ],
 * };
 * const command = new UpdateAuthorizerCommand(input);
 * const response = await client.send(command);
 * // { // Authorizer
 * //   id: "STRING_VALUE",
 * //   name: "STRING_VALUE",
 * //   type: "TOKEN" || "REQUEST" || "COGNITO_USER_POOLS" || "JWT",
 * //   providerARNs: [ // ListOfARNs
 * //     "STRING_VALUE",
 * //   ],
 * //   authType: "STRING_VALUE",
 * //   authorizerUri: "STRING_VALUE",
 * //   authorizerCredentials: "STRING_VALUE",
 * //   identitySource: "STRING_VALUE",
 * //   identityValidationExpression: "STRING_VALUE",
 * //   authorizerResultTtlInSeconds: Number("int"),
 * //   jwtConfiguration: { // JwtConfiguration
 * //     issuers: [ // ListOfJwtIssuer
 * //       { // JwtIssuer
 * //         issuer: "STRING_VALUE",
 * //         audiences: [ // ListOfString
 * //           "STRING_VALUE",
 * //         ],
 * //         additionalClaims: [ // ListOfJwtAdditionalClaim
 * //           { // JwtAdditionalClaim
 * //             claimName: "STRING_VALUE", // required
 * //             format: "SINGLE_STRING", // required
 * //             required: true || false,
 * //             expectedValues: [
 * //               "STRING_VALUE",
 * //             ],
 * //           },
 * //         ],
 * //         jwksUri: "STRING_VALUE",
 * //       },
 * //     ],
 * //     defaultAlgorithms: [ // ListOfJwtSigningAlgorithm
 * //       "RS256" || "RS384" || "RS512" || "ES256" || "ES384" || "ES512",
 * //     ],
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateAuthorizerCommandInput - {@link UpdateAuthorizerCommandInput}
 * @returns {@link UpdateAuthorizerCommandOutput}
 * @see {@link UpdateAuthorizerCommandInput} for command's `input` shape.
 * @see {@link UpdateAuthorizerCommandOutput} for command's `response` shape.
 * @see {@link APIGatewayClientResolvedConfig | config} for APIGatewayClient's `config` shape.
 *
 * @throws {@link BadRequestException} (client fault)
 *
 * The submitted request is not valid, for example, the input is incomplete or incorrect. See the accompanying error message for details.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request configuration has conflicts. For details, see the accompanying error message.
 *
 * @throws {@link LimitExceededException} (client fault)
 *
 * The request exceeded the rate limit. Retry after the specified time period.
 *
 * @throws {@link NotFoundException} (client fault)
 *
 * The requested resource is not found. Make sure that the request URI is correct.
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *
 * The request has reached its throttling limit. Retry after the specified time period.
 *
 * @throws {@link UnauthorizedException} (client fault)
 *
 * The request is denied because the caller has insufficient permissions.
 *
 * @throws {@link APIGatewayServiceException}
 *
 * Base exception class for all service exceptions from APIGateway service.
 *
 * @public
 */
export class UpdateAuthorizerCommand extends command<UpdateAuthorizerCommandInput, UpdateAuthorizerCommandOutput>(
  _ep0,
  _mw0,
  "UpdateAuthorizer",
  UpdateAuthorizer$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateAuthorizerRequest;
      output: Authorizer;
    };
    sdk: {
      input: UpdateAuthorizerCommandInput;
      output: UpdateAuthorizerCommandOutput;
    };
  };
}
