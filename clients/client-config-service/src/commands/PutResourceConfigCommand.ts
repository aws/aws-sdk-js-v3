// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutResourceConfigRequest } from "../models/models_0";
import { PutResourceConfig$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutResourceConfigCommand}.
 */
export interface PutResourceConfigCommandInput extends PutResourceConfigRequest {}
/**
 * @public
 *
 * The output of {@link PutResourceConfigCommand}.
 */
export interface PutResourceConfigCommandOutput extends __MetadataBearer {}

/**
 * Records the configuration state for the resource provided in the request. The configuration state of a resource is represented in
 * Config as Configuration Items. Once this API records the configuration item, you can retrieve the list of configuration items for the
 * custom resource type using existing Config APIs.
 *
 * > **Note:**
 * >
 * > The custom resource type must be registered with CloudFormation. This API accepts the configuration item registered with
 * > CloudFormation.
 * >
 * > When you call this API, Config only stores configuration state of the resource provided in the request. This API does not change or
 * > remediate the configuration of the resource.
 * >
 * > Write-only schema properites are not recorded as part of the published configuration item.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConfigServiceClient, PutResourceConfigCommand } from "@aws-sdk/client-config-service"; // ES Modules import
 * // const { ConfigServiceClient, PutResourceConfigCommand } = require("@aws-sdk/client-config-service"); // CommonJS import
 * // import type { ConfigServiceClientConfig } from "@aws-sdk/client-config-service";
 * const config = {}; // type is ConfigServiceClientConfig
 * const client = new ConfigServiceClient(config);
 * const input = { // PutResourceConfigRequest
 *   ResourceType: "STRING_VALUE", // required
 *   SchemaVersionId: "STRING_VALUE", // required
 *   ResourceId: "STRING_VALUE", // required
 *   ResourceName: "STRING_VALUE",
 *   Configuration: "STRING_VALUE", // required
 *   Tags: { // Tags
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new PutResourceConfigCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param PutResourceConfigCommandInput - {@link PutResourceConfigCommandInput}
 * @returns {@link PutResourceConfigCommandOutput}
 * @see {@link PutResourceConfigCommandInput} for command's `input` shape.
 * @see {@link PutResourceConfigCommandOutput} for command's `response` shape.
 * @see {@link ConfigServiceClientResolvedConfig | config} for ConfigServiceClient's `config` shape.
 *
 * @throws {@link InsufficientPermissionsException} (client fault)
 *
 * Indicates one of the following errors:
 *
 * - For [PutConfigRule](https://docs.aws.amazon.com/config/latest/APIReference/API_PutConfigRule.html), the rule cannot be created
 *   because the IAM role assigned to Config lacks permissions to perform the config:Put* action.
 * - For [PutConfigRule](https://docs.aws.amazon.com/config/latest/APIReference/API_PutConfigRule.html), the Lambda function cannot be
 *   invoked. Check the function ARN, and check the function's permissions.
 * - For [PutOrganizationConfigRule](https://docs.aws.amazon.com/config/latest/APIReference/API_PutOrganizationConfigRule.html),
 *   organization Config rule cannot be created because you do not have permissions to call IAM `GetRole` action or create a
 *   service-linked role.
 * - For [PutConformancePack](https://docs.aws.amazon.com/config/latest/APIReference/API_PutConformancePack.html) and
 *   [PutOrganizationConformancePack](https://docs.aws.amazon.com/config/latest/APIReference/API_PutOrganizationConformancePack.html), a
 *   conformance pack cannot be created because you do not have the following permissions:
 *
 *   - You do not have permission to call IAM `GetRole` action or create a service-linked role.
 *   - You do not have permission to read Amazon S3 bucket or call SSM:GetDocument.
 * - For
 *   [PutServiceLinkedConfigurationRecorder](https://docs.aws.amazon.com/config/latest/APIReference/API_PutServiceLinkedConfigurationRecorder.html),
 *   a service-linked configuration recorder cannot be created because you do not have the following permissions: IAM
 *   `CreateServiceLinkedRole`.
 * - For [PutConnector](https://docs.aws.amazon.com/config/latest/APIReference/API_PutConnector.html), a connector cannot be created
 *   because you do not have the following permissions: IAM `CreateServiceLinkedRole`.
 *
 * @throws {@link MaxActiveResourcesExceededException} (client fault)
 *
 * You have reached the limit of active custom resource types in your account. There is a limit of 100,000. Delete unused resources using
 * [DeleteResourceConfig](https://docs.aws.amazon.com/config/latest/APIReference/API_DeleteResourceConfig.html) .
 *
 * @throws {@link NoRunningConfigurationRecorderException} (client fault)
 *
 * There is no configuration recorder running.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The requested operation is not valid. You will see this exception if there are missing required fields or if the input value fails the
 * validation.
 *
 * For [PutStoredQuery](https://docs.aws.amazon.com/config/latest/APIReference/API_PutStoredQuery.html), one of the following errors:
 *
 * - There are missing required fields.
 * - The input value fails the validation.
 * - You are trying to create more than 300 queries.
 *
 * For [DescribeConfigurationRecorders](https://docs.aws.amazon.com/config/latest/APIReference/API_DescribeConfigurationRecorders.html)
 * and
 * [DescribeConfigurationRecorderStatus](https://docs.aws.amazon.com/config/latest/APIReference/API_DescribeConfigurationRecorderStatus.html),
 * one of the following errors:
 *
 * - You have specified more than one configuration recorder.
 * - You have provided a service principal for service-linked configuration recorder that is not valid.
 *
 * For [AssociateResourceTypes](https://docs.aws.amazon.com/config/latest/APIReference/API_AssociateResourceTypes.html) and
 * [DisassociateResourceTypes](https://docs.aws.amazon.com/config/latest/APIReference/API_DisassociateResourceTypes.html), one of the
 * following errors:
 *
 * - Your configuraiton recorder has a recording strategy that does not allow the association or disassociation of resource types.
 * - One or more of the specified resource types are already associated or disassociated with the configuration recorder.
 * - For service-linked configuration recorders, the configuration recorder does not record one or more of the specified resource types.
 *
 * For
 * [DeleteServiceLinkedConfigurationRecorder](https://docs.aws.amazon.com/config/latest/APIReference/API_DeleteServiceLinkedConfigurationRecorder.html),
 * one of the following errors:
 *
 * - You have provided both `Arn` and `ServicePrincipal`. Only one of `Arn` or `ServicePrincipal` can be specified.
 * - You have provided a service principal for service-linked configuration recorder that is not valid.
 *
 * @throws {@link ConfigServiceServiceException}
 *
 * Base exception class for all service exceptions from ConfigService service.
 *
 * @public
 */
export class PutResourceConfigCommand extends command<PutResourceConfigCommandInput, PutResourceConfigCommandOutput>(
  _ep0,
  _mw0,
  "PutResourceConfig",
  PutResourceConfig$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutResourceConfigRequest;
      output: {};
    };
    sdk: {
      input: PutResourceConfigCommandInput;
      output: PutResourceConfigCommandOutput;
    };
  };
}
