// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateEnvironmentInput, CreateEnvironmentOutput } from "../models/models_0";
import { CreateEnvironment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateEnvironmentCommand}.
 */
export interface CreateEnvironmentCommandInput extends CreateEnvironmentInput {}
/**
 * @public
 *
 * The output of {@link CreateEnvironmentCommand}.
 */
export interface CreateEnvironmentCommandOutput extends CreateEnvironmentOutput, __MetadataBearer {}

/**
 * Creates an environment and starts its validation and any requested provisioning. Storage provisioning and dependency checks may
 * continue after the initial 201 response; use GetEnvironment to observe completion.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, CreateEnvironmentCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, CreateEnvironmentCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // CreateEnvironmentInput
 *   name: "STRING_VALUE", // required
 *   configuration: { // CreateEnvironmentConfiguration
 *     codeConfiguration: { // CreateCodeConfiguration
 *       sourceConfiguration: { // EnvironmentSourceConfiguration
 *         s3Sources: [ // EnvironmentS3Sources
 *           { // EnvironmentS3IntegrationSource
 *             integrationId: "STRING_VALUE", // required
 *             codePrefix: "STRING_VALUE",
 *             contextPrefix: "STRING_VALUE",
 *           },
 *         ],
 *         repositorySources: [ // EnvironmentRepositorySources
 *           { // EnvironmentRepositorySource
 *             integrationId: "STRING_VALUE", // required
 *             repository: "STRING_VALUE", // required
 *             defaultBranch: "STRING_VALUE",
 *           },
 *         ],
 *       },
 *       environmentConfiguration: { // EnvironmentConfiguration
 *         network: { // EnvironmentNetworkConfiguration
 *           allowedDomains: [ // DomainNames
 *             "STRING_VALUE",
 *           ],
 *         },
 *         scanFrequency: "STRING_VALUE",
 *         patchCreationPolicy: "ENABLED" || "DISABLED",
 *         focusMode: "COMPREHENSIVE" || "FOCUSED",
 *         issueBudget: { // IssueBudget
 *           maxIssuesPerScan: Number("int"), // required
 *         },
 *       },
 *     },
 *     pentestConfiguration: { // PentestConfigurationInput
 *       awsResources: { // PentestAwsResources
 *         vpcs: [ // PentestVpcs
 *           { // PentestVpc
 *             vpcArn: "STRING_VALUE", // required
 *             securityGroupArns: [ // PentestSecurityGroupArns // required
 *               "STRING_VALUE",
 *             ],
 *             subnetArns: [ // PentestSubnetArns // required
 *               "STRING_VALUE",
 *             ],
 *           },
 *         ],
 *         logGroups: [ // PentestLogGroupArns
 *           "STRING_VALUE",
 *         ],
 *         s3Buckets: [ // PentestS3BucketArns
 *           "STRING_VALUE",
 *         ],
 *         secretArns: [ // PentestSecretArns
 *           "STRING_VALUE",
 *         ],
 *         lambdaFunctionArns: [ // PentestLambdaFunctionArns
 *           "STRING_VALUE",
 *         ],
 *         iamRoles: [ // PentestIamRoleArns
 *           "STRING_VALUE",
 *         ],
 *       },
 *       targetDomainIds: [ // PentestTargetDomainIds
 *         "STRING_VALUE",
 *       ],
 *     },
 *   },
 *   tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateEnvironmentCommand(input);
 * const response = await client.send(command);
 * // { // CreateEnvironmentOutput
 * //   environmentId: "STRING_VALUE", // required
 * //   environmentArn: "STRING_VALUE", // required
 * //   status: "ACTIVE", // required
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   tags: { // TagMap
 * //     "<keys>": "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateEnvironmentCommandInput - {@link CreateEnvironmentCommandInput}
 * @returns {@link CreateEnvironmentCommandOutput}
 * @see {@link CreateEnvironmentCommandInput} for command's `input` shape.
 * @see {@link CreateEnvironmentCommandOutput} for command's `response` shape.
 * @see {@link ContinuumClientResolvedConfig | config} for ContinuumClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have permission to perform this action. Verify that your IAM policy includes the required permissions.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the current state of the resource. Check the state of the resource and try again.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An unexpected error occurred on the server. Try the request again.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The resource you requested doesn't exist. Check the identifier and try again.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * The request would exceed a service quota. Request a quota increase or reduce your usage, then try again.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request isn't valid. Check the request parameters and try again.
 *
 * @throws {@link ContinuumServiceException}
 *
 * Base exception class for all service exceptions from Continuum service.
 *
 * @public
 */
export class CreateEnvironmentCommand extends command<CreateEnvironmentCommandInput, CreateEnvironmentCommandOutput>(
  _ep0,
  _mw0,
  "CreateEnvironment",
  CreateEnvironment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateEnvironmentInput;
      output: CreateEnvironmentOutput;
    };
    sdk: {
      input: CreateEnvironmentCommandInput;
      output: CreateEnvironmentCommandOutput;
    };
  };
}
