// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetIntegrationConfigurationRequest, GetIntegrationConfigurationResponse } from "../models/models_0";
import { GetIntegrationConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetIntegrationConfigurationCommand}.
 */
export interface GetIntegrationConfigurationCommandInput extends GetIntegrationConfigurationRequest {}
/**
 * @public
 *
 * The output of {@link GetIntegrationConfigurationCommand}.
 */
export interface GetIntegrationConfigurationCommandOutput extends GetIntegrationConfigurationResponse, __MetadataBearer {}

/**
 * Retrieves an integration configuration.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, GetIntegrationConfigurationCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, GetIntegrationConfigurationCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // GetIntegrationConfigurationRequest
 *   IntegrationName: "STRING_VALUE", // required
 * };
 * const command = new GetIntegrationConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // GetIntegrationConfigurationResponse
 * //   IntegrationName: "STRING_VALUE", // required
 * //   IntegrationArn: "STRING_VALUE", // required
 * //   IntegrationTypeId: "STRING_VALUE", // required
 * //   ResourceConfiguration: { // ResourceConfiguration Union: only one key present
 * //     S3: { // S3Configuration
 * //       BucketArn: "STRING_VALUE", // required
 * //     },
 * //     Dsql: { // DsqlConfiguration
 * //       ClusterArn: "STRING_VALUE", // required
 * //       DatabaseUser: "STRING_VALUE", // required
 * //     },
 * //     Bedrock: { // BedrockConfiguration
 * //       RegionName: "STRING_VALUE", // required
 * //       ModelId: "STRING_VALUE",
 * //     },
 * //     Custom: { // CustomConfiguration
 * //       ResourceArn: "STRING_VALUE",
 * //     },
 * //   },
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   UpdatedAt: new Date("TIMESTAMP"),
 * //   EnvironmentVariables: [ // IntegrationEnvironmentVariableList // required
 * //     { // IntegrationEnvironmentVariable
 * //       Key: "STRING_VALUE", // required
 * //       KeyOverride: "STRING_VALUE",
 * //       Value: "STRING_VALUE",
 * //       Type: "PLAINTEXT" || "SENSITIVE",
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param GetIntegrationConfigurationCommandInput - {@link GetIntegrationConfigurationCommandInput}
 * @returns {@link GetIntegrationConfigurationCommandOutput}
 * @see {@link GetIntegrationConfigurationCommandInput} for command's `input` shape.
 * @see {@link GetIntegrationConfigurationCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient permissions to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal error occurred. Retry the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied because the request rate exceeds the allowed limit.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request contains invalid parameters or is otherwise malformed.
 *
 * @throws {@link AmplifyGen3ServiceException}
 *
 * Base exception class for all service exceptions from AmplifyGen3 service.
 *
 * @public
 */
export class GetIntegrationConfigurationCommand extends command<GetIntegrationConfigurationCommandInput, GetIntegrationConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "GetIntegrationConfiguration",
  GetIntegrationConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetIntegrationConfigurationRequest;
      output: GetIntegrationConfigurationResponse;
    };
    sdk: {
      input: GetIntegrationConfigurationCommandInput;
      output: GetIntegrationConfigurationCommandOutput;
    };
  };
}
