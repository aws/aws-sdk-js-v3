// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateIntegrationConfigurationRequest, CreateIntegrationConfigurationResponse } from "../models/models_0";
import { CreateIntegrationConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateIntegrationConfigurationCommand}.
 */
export interface CreateIntegrationConfigurationCommandInput extends CreateIntegrationConfigurationRequest {}
/**
 * @public
 *
 * The output of {@link CreateIntegrationConfigurationCommand}.
 */
export interface CreateIntegrationConfigurationCommandOutput extends CreateIntegrationConfigurationResponse, __MetadataBearer {}

/**
 * <p>Creates an integration configuration that makes an external resource available to app environments. Amplify Gen 3 handles IAM permissions and credential management automatically, so there are no role assumptions in your application code.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, CreateIntegrationConfigurationCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, CreateIntegrationConfigurationCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // CreateIntegrationConfigurationRequest
 *   IntegrationName: "STRING_VALUE", // required
 *   IntegrationTypeId: "STRING_VALUE", // required
 *   ResourceConfiguration: { // ResourceConfiguration Union: only one key present
 *     S3: { // S3Configuration
 *       BucketArn: "STRING_VALUE", // required
 *     },
 *     Dsql: { // DsqlConfiguration
 *       ClusterArn: "STRING_VALUE", // required
 *       DatabaseUser: "STRING_VALUE", // required
 *     },
 *     Bedrock: { // BedrockConfiguration
 *       RegionName: "STRING_VALUE", // required
 *       ModelId: "STRING_VALUE",
 *     },
 *     Custom: { // CustomConfiguration
 *       ResourceArn: "STRING_VALUE",
 *     },
 *   },
 *   Tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 *   EnvironmentVariables: [ // IntegrationEnvironmentVariableInputList
 *     { // IntegrationEnvironmentVariableInput
 *       Key: "STRING_VALUE", // required
 *       KeyOverride: "STRING_VALUE",
 *       Value: "STRING_VALUE",
 *       Type: "PLAINTEXT" || "SENSITIVE",
 *     },
 *   ],
 * };
 * const command = new CreateIntegrationConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // CreateIntegrationConfigurationResponse
 * //   IntegrationArn: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreateIntegrationConfigurationCommandInput - {@link CreateIntegrationConfigurationCommandInput}
 * @returns {@link CreateIntegrationConfigurationCommandOutput}
 * @see {@link CreateIntegrationConfigurationCommandInput} for command's `input` shape.
 * @see {@link CreateIntegrationConfigurationCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota for your account.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because the request rate exceeds the allowed limit.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request contains invalid parameters or is otherwise malformed.</p>
 *
 * @throws {@link AmplifyGen3ServiceException}
 * <p>Base exception class for all service exceptions from AmplifyGen3 service.</p>
 *
 *
 * @public
 */
export class CreateIntegrationConfigurationCommand extends command<CreateIntegrationConfigurationCommandInput, CreateIntegrationConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "CreateIntegrationConfiguration",
  CreateIntegrationConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateIntegrationConfigurationRequest;
      output: CreateIntegrationConfigurationResponse;
    };
    sdk: {
      input: CreateIntegrationConfigurationCommandInput;
      output: CreateIntegrationConfigurationCommandOutput;
    };
  };
}
