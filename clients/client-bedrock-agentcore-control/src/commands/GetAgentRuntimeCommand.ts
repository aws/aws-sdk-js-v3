// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAgentRuntimeRequest, GetAgentRuntimeResponse } from "../models/models_0";
import { GetAgentRuntime$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAgentRuntimeCommand}.
 */
export interface GetAgentRuntimeCommandInput extends GetAgentRuntimeRequest {}
/**
 * @public
 *
 * The output of {@link GetAgentRuntimeCommand}.
 */
export interface GetAgentRuntimeCommandOutput extends GetAgentRuntimeResponse, __MetadataBearer {}

/**
 * <p>Gets an Amazon Bedrock AgentCore Runtime.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BedrockAgentCoreControlClient, GetAgentRuntimeCommand } from "@aws-sdk/client-bedrock-agentcore-control"; // ES Modules import
 * // const { BedrockAgentCoreControlClient, GetAgentRuntimeCommand } = require("@aws-sdk/client-bedrock-agentcore-control"); // CommonJS import
 * // import type { BedrockAgentCoreControlClientConfig } from "@aws-sdk/client-bedrock-agentcore-control";
 * const config = {}; // type is BedrockAgentCoreControlClientConfig
 * const client = new BedrockAgentCoreControlClient(config);
 * const input = { // GetAgentRuntimeRequest
 *   agentRuntimeId: "STRING_VALUE", // required
 *   agentRuntimeVersion: "STRING_VALUE",
 * };
 * const command = new GetAgentRuntimeCommand(input);
 * const response = await client.send(command);
 * // { // GetAgentRuntimeResponse
 * //   agentRuntimeArn: "STRING_VALUE", // required
 * //   agentRuntimeName: "STRING_VALUE", // required
 * //   agentRuntimeId: "STRING_VALUE", // required
 * //   agentRuntimeVersion: "STRING_VALUE", // required
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   lastUpdatedAt: new Date("TIMESTAMP"), // required
 * //   roleArn: "STRING_VALUE", // required
 * //   networkConfiguration: { // NetworkConfiguration
 * //     networkMode: "PUBLIC" || "VPC", // required
 * //     networkModeConfig: { // VpcConfig
 * //       securityGroups: [ // SecurityGroups // required
 * //         "STRING_VALUE",
 * //       ],
 * //       subnets: [ // Subnets // required
 * //         "STRING_VALUE",
 * //       ],
 * //       requireServiceS3Endpoint: true || false,
 * //     },
 * //   },
 * //   status: "CREATING" || "CREATE_FAILED" || "UPDATING" || "UPDATE_FAILED" || "READY" || "DELETING" || "DELETE_FAILED", // required
 * //   lifecycleConfiguration: { // LifecycleConfiguration
 * //     idleRuntimeSessionTimeout: Number("int"),
 * //     maxLifetime: Number("int"),
 * //   },
 * //   hooksConfiguration: { // RuntimeHooksConfiguration
 * //     build: { // BuildLifecycleHooks
 * //       warmup: { // LifecycleHook
 * //         action: { // LifecycleHookAction Union: only one key present
 * //           httpPost: { // HttpPostLifecycleHookAction
 * //             path: "STRING_VALUE", // required
 * //             port: Number("int"),
 * //           },
 * //         },
 * //       },
 * //     },
 * //   },
 * //   failureReason: "STRING_VALUE",
 * //   description: "STRING_VALUE",
 * //   workloadIdentityDetails: { // WorkloadIdentityDetails
 * //     workloadIdentityArn: "STRING_VALUE", // required
 * //   },
 * //   workloadIdentityTemplateArn: "STRING_VALUE",
 * //   agentRuntimeArtifact: { // AgentRuntimeArtifact Union: only one key present
 * //     containerConfiguration: { // ContainerConfiguration
 * //       containerUri: "STRING_VALUE", // required
 * //     },
 * //     codeConfiguration: { // CodeConfiguration
 * //       code: { // Code Union: only one key present
 * //         s3: { // S3Location
 * //           bucket: "STRING_VALUE", // required
 * //           prefix: "STRING_VALUE", // required
 * //           versionId: "STRING_VALUE",
 * //         },
 * //       },
 * //       runtime: "PYTHON_3_10" || "PYTHON_3_11" || "PYTHON_3_12" || "PYTHON_3_13" || "PYTHON_3_14" || "NODE_22", // required
 * //       entryPoint: [ // EntryPoints // required
 * //         "STRING_VALUE",
 * //       ],
 * //     },
 * //   },
 * //   protocolConfiguration: { // ProtocolConfiguration
 * //     serverProtocol: "MCP" || "HTTP" || "A2A" || "AGUI", // required
 * //     port: Number("int"),
 * //     path: "STRING_VALUE",
 * //   },
 * //   environmentVariables: { // EnvironmentVariablesMap
 * //     "<keys>": "STRING_VALUE",
 * //   },
 * //   authorizerConfiguration: { // AuthorizerConfiguration Union: only one key present
 * //     customJWTAuthorizer: { // CustomJWTAuthorizerConfiguration
 * //       discoveryUrl: "STRING_VALUE", // required
 * //       allowedAudience: [ // AllowedAudienceList
 * //         "STRING_VALUE",
 * //       ],
 * //       allowedClients: [ // AllowedClientsList
 * //         "STRING_VALUE",
 * //       ],
 * //       allowedScopes: [ // AllowedScopesType
 * //         "STRING_VALUE",
 * //       ],
 * //       advertisedScopeMapping: { // AdvertisedScopeMappingType
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //       customClaims: [ // CustomClaimValidationsType
 * //         { // CustomClaimValidationType
 * //           inboundTokenClaimName: "STRING_VALUE", // required
 * //           inboundTokenClaimValueType: "STRING" || "STRING_ARRAY", // required
 * //           authorizingClaimMatchValue: { // AuthorizingClaimMatchValueType
 * //             claimMatchValue: { // ClaimMatchValueType Union: only one key present
 * //               matchValueString: "STRING_VALUE",
 * //               matchValueStringList: [ // MatchValueStringList
 * //                 "STRING_VALUE",
 * //               ],
 * //             },
 * //             claimMatchOperator: "EQUALS" || "CONTAINS" || "CONTAINS_ANY", // required
 * //           },
 * //         },
 * //       ],
 * //       privateEndpoint: { // PrivateEndpoint Union: only one key present
 * //         selfManagedLatticeResource: { // SelfManagedLatticeResource Union: only one key present
 * //           resourceConfigurationIdentifier: "STRING_VALUE",
 * //         },
 * //         managedVpcResource: { // ManagedVpcResource
 * //           vpcIdentifier: "STRING_VALUE", // required
 * //           subnetIds: [ // SubnetIds // required
 * //             "STRING_VALUE",
 * //           ],
 * //           endpointIpAddressType: "IPV4" || "IPV6", // required
 * //           securityGroupIds: [ // SecurityGroupIds
 * //             "STRING_VALUE",
 * //           ],
 * //           tags: { // TagsMap
 * //             "<keys>": "STRING_VALUE",
 * //           },
 * //           routingDomain: "STRING_VALUE",
 * //         },
 * //       },
 * //       privateEndpointOverrides: [ // PrivateEndpointOverrides
 * //         { // PrivateEndpointOverride
 * //           domain: "STRING_VALUE", // required
 * //           privateEndpoint: {//  Union: only one key present
 * //             selfManagedLatticeResource: {//  Union: only one key present
 * //               resourceConfigurationIdentifier: "STRING_VALUE",
 * //             },
 * //             managedVpcResource: {
 * //               vpcIdentifier: "STRING_VALUE", // required
 * //               subnetIds: [ // required
 * //                 "STRING_VALUE",
 * //               ],
 * //               endpointIpAddressType: "IPV4" || "IPV6", // required
 * //               securityGroupIds: [
 * //                 "STRING_VALUE",
 * //               ],
 * //               tags: {
 * //                 "<keys>": "STRING_VALUE",
 * //               },
 * //               routingDomain: "STRING_VALUE",
 * //             },
 * //           },
 * //         },
 * //       ],
 * //       certificateConfigurations: [ // CertificateConfigurationList
 * //         { // CertificateConfiguration Union: only one key present
 * //           s3: { // S3CertificateConfiguration
 * //             uri: "STRING_VALUE", // required
 * //             bucketOwnerAccountId: "STRING_VALUE",
 * //           },
 * //           secretsManager: { // SecretsManagerCertificateConfiguration
 * //             secretArn: "STRING_VALUE", // required
 * //           },
 * //         },
 * //       ],
 * //       allowedWorkloadConfiguration: { // AllowedWorkloadConfiguration
 * //         hostingEnvironments: [ // HostingEnvironmentListType
 * //           { // HostingEnvironment
 * //             arn: "STRING_VALUE", // required
 * //           },
 * //         ],
 * //         workloadIdentities: [ // WorkloadIdentityNameListType
 * //           "STRING_VALUE",
 * //         ],
 * //       },
 * //     },
 * //   },
 * //   requestHeaderConfiguration: { // RequestHeaderConfiguration Union: only one key present
 * //     requestHeaderAllowlist: [ // RequestHeaderAllowlist
 * //       "STRING_VALUE",
 * //     ],
 * //   },
 * //   metadataConfiguration: { // RuntimeMetadataConfiguration
 * //     requireMMDSV2: true || false, // required
 * //   },
 * //   filesystemConfigurations: [ // FilesystemConfigurations
 * //     { // FilesystemConfiguration Union: only one key present
 * //       sessionStorage: { // SessionStorageConfiguration
 * //         mountPath: "STRING_VALUE", // required
 * //       },
 * //       s3FilesAccessPoint: { // S3FilesAccessPointConfiguration
 * //         accessPointArn: "STRING_VALUE", // required
 * //         mountPath: "STRING_VALUE", // required
 * //       },
 * //       efsAccessPoint: { // EfsAccessPointConfiguration
 * //         accessPointArn: "STRING_VALUE", // required
 * //         mountPath: "STRING_VALUE", // required
 * //       },
 * //       capacityProviderVolume: { // CapacityProviderVolumeConfiguration
 * //         volumeName: "STRING_VALUE", // required
 * //         mountPath: "STRING_VALUE", // required
 * //       },
 * //       s3BucketMount: { // S3BucketMountConfiguration
 * //         bucket: "STRING_VALUE", // required
 * //         mountPath: "STRING_VALUE", // required
 * //         prefix: "STRING_VALUE",
 * //         s3BucketOwner: "STRING_VALUE",
 * //         s3BucketRegion: "STRING_VALUE",
 * //       },
 * //     },
 * //   ],
 * //   capacityProviderConfiguration: { // CapacityProviderConfiguration
 * //     capacityProviderArn: "STRING_VALUE", // required
 * //     operatingSystemConfiguration: { // OperatingSystemConfiguration Union: only one key present
 * //       linux: { // LinuxOperatingSystemConfiguration
 * //         privilegeMode: "STANDARD" || "PRIVILEGED",
 * //       },
 * //     },
 * //   },
 * //   platformVersion: "STRING_VALUE",
 * //   allowedPorts: [ // AllowedPorts
 * //     { // AllowedPort Union: only one key present
 * //       port: Number("int"),
 * //       portRange: { // PortRange
 * //         from: Number("int"), // required
 * //         to: Number("int"), // required
 * //       },
 * //     },
 * //   ],
 * //   resourceConfigurations: [ // ResourceConfigurations
 * //     { // ResourceConfiguration
 * //       minimumMemoryInMiB: Number("int"), // required
 * //     },
 * //   ],
 * //   cpuConfigurations: [ // CpuConfigurations
 * //     { // CpuConfiguration
 * //       architecture: "ARM64" || "X86_64", // required
 * //     },
 * //   ],
 * //   quarantineStatus: "QUARANTINING" || "QUARANTINED" || "UNQUARANTINING",
 * // };
 *
 * ```
 *
 * @param GetAgentRuntimeCommandInput - {@link GetAgentRuntimeCommandInput}
 * @returns {@link GetAgentRuntimeCommandOutput}
 * @see {@link GetAgentRuntimeCommandInput} for command's `input` shape.
 * @see {@link GetAgentRuntimeCommandOutput} for command's `response` shape.
 * @see {@link BedrockAgentCoreControlClientResolvedConfig | config} for BedrockAgentCoreControlClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>This exception is thrown when a request is denied per access permissions</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>This exception is thrown if there was an unexpected error during processing of request</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>This exception is thrown when a resource referenced by the operation does not exist</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>This exception is thrown when the number of requests exceeds the limit</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input fails to satisfy the constraints specified by the service.</p>
 *
 * @throws {@link BedrockAgentCoreControlServiceException}
 * <p>Base exception class for all service exceptions from BedrockAgentCoreControl service.</p>
 *
 *
 * @public
 */
export class GetAgentRuntimeCommand extends command<GetAgentRuntimeCommandInput, GetAgentRuntimeCommandOutput>(
  _ep0,
  _mw0,
  "GetAgentRuntime",
  GetAgentRuntime$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAgentRuntimeRequest;
      output: GetAgentRuntimeResponse;
    };
    sdk: {
      input: GetAgentRuntimeCommandInput;
      output: GetAgentRuntimeCommandOutput;
    };
  };
}
