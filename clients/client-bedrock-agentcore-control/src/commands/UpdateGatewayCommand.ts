// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateGatewayRequest, UpdateGatewayResponse } from "../models/models_1";
import { UpdateGateway$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateGatewayCommand}.
 */
export interface UpdateGatewayCommandInput extends UpdateGatewayRequest {}
/**
 * @public
 *
 * The output of {@link UpdateGatewayCommand}.
 */
export interface UpdateGatewayCommandOutput extends UpdateGatewayResponse, __MetadataBearer {}

/**
 * <p>Updates an existing gateway.</p> <p>Replaces the entire gateway configuration. Any optional field that you omit, including fields in <code>protocolConfiguration</code>, is reset. For information about retrieving the current configuration, see <a href="https://docs.aws.amazon.com/bedrock-agentcore-control/latest/APIReference/API_GetGateway.html">GetGateway</a>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BedrockAgentCoreControlClient, UpdateGatewayCommand } from "@aws-sdk/client-bedrock-agentcore-control"; // ES Modules import
 * // const { BedrockAgentCoreControlClient, UpdateGatewayCommand } = require("@aws-sdk/client-bedrock-agentcore-control"); // CommonJS import
 * // import type { BedrockAgentCoreControlClientConfig } from "@aws-sdk/client-bedrock-agentcore-control";
 * const config = {}; // type is BedrockAgentCoreControlClientConfig
 * const client = new BedrockAgentCoreControlClient(config);
 * const input = { // UpdateGatewayRequest
 *   gatewayIdentifier: "STRING_VALUE", // required
 *   name: "STRING_VALUE", // required
 *   description: "STRING_VALUE",
 *   roleArn: "STRING_VALUE", // required
 *   protocolType: "MCP",
 *   protocolConfiguration: { // GatewayProtocolConfiguration Union: only one key present
 *     mcp: { // MCPGatewayConfiguration
 *       supportedVersions: [ // McpSupportedVersions
 *         "STRING_VALUE",
 *       ],
 *       instructions: "STRING_VALUE",
 *       searchType: "SEMANTIC",
 *       sessionConfiguration: { // SessionConfiguration
 *         sessionTimeoutInSeconds: Number("int"),
 *       },
 *       streamingConfiguration: { // StreamingConfiguration
 *         enableResponseStreaming: true || false,
 *       },
 *       disableMcpListToolsPagination: true || false,
 *       listingFailureMode: "FAIL_FAST" || "SKIP_FAILED",
 *     },
 *   },
 *   authorizerType: "CUSTOM_JWT" || "AWS_IAM" || "NONE" || "AUTHENTICATE_ONLY", // required
 *   authorizerConfiguration: { // AuthorizerConfiguration Union: only one key present
 *     customJWTAuthorizer: { // CustomJWTAuthorizerConfiguration
 *       discoveryUrl: "STRING_VALUE", // required
 *       allowedAudience: [ // AllowedAudienceList
 *         "STRING_VALUE",
 *       ],
 *       allowedClients: [ // AllowedClientsList
 *         "STRING_VALUE",
 *       ],
 *       allowedScopes: [ // AllowedScopesType
 *         "STRING_VALUE",
 *       ],
 *       advertisedScopeMapping: { // AdvertisedScopeMappingType
 *         "<keys>": "STRING_VALUE",
 *       },
 *       customClaims: [ // CustomClaimValidationsType
 *         { // CustomClaimValidationType
 *           inboundTokenClaimName: "STRING_VALUE", // required
 *           inboundTokenClaimValueType: "STRING" || "STRING_ARRAY", // required
 *           authorizingClaimMatchValue: { // AuthorizingClaimMatchValueType
 *             claimMatchValue: { // ClaimMatchValueType Union: only one key present
 *               matchValueString: "STRING_VALUE",
 *               matchValueStringList: [ // MatchValueStringList
 *                 "STRING_VALUE",
 *               ],
 *             },
 *             claimMatchOperator: "EQUALS" || "CONTAINS" || "CONTAINS_ANY", // required
 *           },
 *         },
 *       ],
 *       privateEndpoint: { // PrivateEndpoint Union: only one key present
 *         selfManagedLatticeResource: { // SelfManagedLatticeResource Union: only one key present
 *           resourceConfigurationIdentifier: "STRING_VALUE",
 *         },
 *         managedVpcResource: { // ManagedVpcResource
 *           vpcIdentifier: "STRING_VALUE", // required
 *           subnetIds: [ // SubnetIds // required
 *             "STRING_VALUE",
 *           ],
 *           endpointIpAddressType: "IPV4" || "IPV6", // required
 *           securityGroupIds: [ // SecurityGroupIds
 *             "STRING_VALUE",
 *           ],
 *           tags: { // TagsMap
 *             "<keys>": "STRING_VALUE",
 *           },
 *           routingDomain: "STRING_VALUE",
 *         },
 *       },
 *       privateEndpointOverrides: [ // PrivateEndpointOverrides
 *         { // PrivateEndpointOverride
 *           domain: "STRING_VALUE", // required
 *           privateEndpoint: {//  Union: only one key present
 *             selfManagedLatticeResource: {//  Union: only one key present
 *               resourceConfigurationIdentifier: "STRING_VALUE",
 *             },
 *             managedVpcResource: {
 *               vpcIdentifier: "STRING_VALUE", // required
 *               subnetIds: [ // required
 *                 "STRING_VALUE",
 *               ],
 *               endpointIpAddressType: "IPV4" || "IPV6", // required
 *               securityGroupIds: [
 *                 "STRING_VALUE",
 *               ],
 *               tags: {
 *                 "<keys>": "STRING_VALUE",
 *               },
 *               routingDomain: "STRING_VALUE",
 *             },
 *           },
 *         },
 *       ],
 *       certificateConfigurations: [ // CertificateConfigurationList
 *         { // CertificateConfiguration Union: only one key present
 *           s3: { // S3CertificateConfiguration
 *             uri: "STRING_VALUE", // required
 *             bucketOwnerAccountId: "STRING_VALUE",
 *           },
 *           secretsManager: { // SecretsManagerCertificateConfiguration
 *             secretArn: "STRING_VALUE", // required
 *           },
 *         },
 *       ],
 *       allowedWorkloadConfiguration: { // AllowedWorkloadConfiguration
 *         hostingEnvironments: [ // HostingEnvironmentListType
 *           { // HostingEnvironment
 *             arn: "STRING_VALUE", // required
 *           },
 *         ],
 *         workloadIdentities: [ // WorkloadIdentityNameListType
 *           "STRING_VALUE",
 *         ],
 *       },
 *     },
 *   },
 *   kmsKeyArn: "STRING_VALUE",
 *   customTransformConfiguration: { // CustomTransformConfiguration
 *     lambda: { // LambdaTransformConfiguration
 *       arn: "STRING_VALUE",
 *     },
 *   },
 *   interceptorConfigurations: [ // GatewayInterceptorConfigurations
 *     { // GatewayInterceptorConfiguration
 *       interceptor: { // InterceptorConfiguration Union: only one key present
 *         lambda: { // LambdaInterceptorConfiguration
 *           arn: "STRING_VALUE", // required
 *         },
 *       },
 *       interceptionPoints: [ // GatewayInterceptionPoints // required
 *         "REQUEST" || "RESPONSE",
 *       ],
 *       inputConfiguration: { // InterceptorInputConfiguration
 *         passRequestHeaders: true || false, // required
 *         payloadFilter: { // InterceptorPayloadFilter
 *           exclude: [ // InterceptorPayloadExclusionSelectorList // required
 *             { // InterceptorPayloadExclusionSelector Union: only one key present
 *               field: "RESPONSE_BODY",
 *             },
 *           ],
 *         },
 *       },
 *       responseInterceptionMode: "BUFFERED" || "STREAM",
 *       responseStreamingConfiguration: { // ResponseStreamingConfiguration
 *         maxEventsPerInvocation: Number("int"),
 *       },
 *     },
 *   ],
 *   policyEngineConfiguration: { // GatewayPolicyEngineConfiguration
 *     arn: "STRING_VALUE", // required
 *     mode: "LOG_ONLY" || "ENFORCE", // required
 *   },
 *   exceptionLevel: "DEBUG",
 *   wafConfiguration: { // WafConfiguration
 *     failureMode: "FAIL_CLOSE" || "FAIL_OPEN",
 *   },
 *   domainOverride: { // DomainOverride
 *     defaultDomain: "STRING_VALUE", // required
 *     alternateDomains: [ // PublicDomainNameList
 *       "STRING_VALUE",
 *     ],
 *   },
 *   workloadIdentityTemplateArn: "STRING_VALUE",
 * };
 * const command = new UpdateGatewayCommand(input);
 * const response = await client.send(command);
 * // { // UpdateGatewayResponse
 * //   gatewayArn: "STRING_VALUE", // required
 * //   gatewayId: "STRING_VALUE", // required
 * //   gatewayUrl: "STRING_VALUE",
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   status: "CREATING" || "UPDATING" || "UPDATE_UNSUCCESSFUL" || "DELETING" || "READY" || "FAILED", // required
 * //   statusReasons: [ // StatusReasons
 * //     "STRING_VALUE",
 * //   ],
 * //   name: "STRING_VALUE", // required
 * //   description: "STRING_VALUE",
 * //   roleArn: "STRING_VALUE",
 * //   protocolType: "MCP",
 * //   protocolConfiguration: { // GatewayProtocolConfiguration Union: only one key present
 * //     mcp: { // MCPGatewayConfiguration
 * //       supportedVersions: [ // McpSupportedVersions
 * //         "STRING_VALUE",
 * //       ],
 * //       instructions: "STRING_VALUE",
 * //       searchType: "SEMANTIC",
 * //       sessionConfiguration: { // SessionConfiguration
 * //         sessionTimeoutInSeconds: Number("int"),
 * //       },
 * //       streamingConfiguration: { // StreamingConfiguration
 * //         enableResponseStreaming: true || false,
 * //       },
 * //       disableMcpListToolsPagination: true || false,
 * //       listingFailureMode: "FAIL_FAST" || "SKIP_FAILED",
 * //     },
 * //   },
 * //   authorizerType: "CUSTOM_JWT" || "AWS_IAM" || "NONE" || "AUTHENTICATE_ONLY", // required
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
 * //   kmsKeyArn: "STRING_VALUE",
 * //   customTransformConfiguration: { // CustomTransformConfiguration
 * //     lambda: { // LambdaTransformConfiguration
 * //       arn: "STRING_VALUE",
 * //     },
 * //   },
 * //   interceptorConfigurations: [ // GatewayInterceptorConfigurations
 * //     { // GatewayInterceptorConfiguration
 * //       interceptor: { // InterceptorConfiguration Union: only one key present
 * //         lambda: { // LambdaInterceptorConfiguration
 * //           arn: "STRING_VALUE", // required
 * //         },
 * //       },
 * //       interceptionPoints: [ // GatewayInterceptionPoints // required
 * //         "REQUEST" || "RESPONSE",
 * //       ],
 * //       inputConfiguration: { // InterceptorInputConfiguration
 * //         passRequestHeaders: true || false, // required
 * //         payloadFilter: { // InterceptorPayloadFilter
 * //           exclude: [ // InterceptorPayloadExclusionSelectorList // required
 * //             { // InterceptorPayloadExclusionSelector Union: only one key present
 * //               field: "RESPONSE_BODY",
 * //             },
 * //           ],
 * //         },
 * //       },
 * //       responseInterceptionMode: "BUFFERED" || "STREAM",
 * //       responseStreamingConfiguration: { // ResponseStreamingConfiguration
 * //         maxEventsPerInvocation: Number("int"),
 * //       },
 * //     },
 * //   ],
 * //   policyEngineConfiguration: { // GatewayPolicyEngineConfiguration
 * //     arn: "STRING_VALUE", // required
 * //     mode: "LOG_ONLY" || "ENFORCE", // required
 * //   },
 * //   workloadIdentityDetails: { // WorkloadIdentityDetails
 * //     workloadIdentityArn: "STRING_VALUE", // required
 * //   },
 * //   exceptionLevel: "DEBUG",
 * //   webAclArn: "STRING_VALUE",
 * //   wafConfiguration: { // WafConfiguration
 * //     failureMode: "FAIL_CLOSE" || "FAIL_OPEN",
 * //   },
 * //   domainOverride: { // DomainOverride
 * //     defaultDomain: "STRING_VALUE", // required
 * //     alternateDomains: [ // PublicDomainNameList
 * //       "STRING_VALUE",
 * //     ],
 * //   },
 * //   workloadIdentityTemplateArn: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param UpdateGatewayCommandInput - {@link UpdateGatewayCommandInput}
 * @returns {@link UpdateGatewayCommandOutput}
 * @see {@link UpdateGatewayCommandInput} for command's `input` shape.
 * @see {@link UpdateGatewayCommandOutput} for command's `response` shape.
 * @see {@link BedrockAgentCoreControlClientResolvedConfig | config} for BedrockAgentCoreControlClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>This exception is thrown when a request is denied per access permissions</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>This exception is thrown when there is a conflict performing an operation</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>This exception is thrown if there was an unexpected error during processing of request</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>This exception is thrown when a resource referenced by the operation does not exist</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>This exception is thrown when a request is made beyond the service quota</p>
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
export class UpdateGatewayCommand extends command<UpdateGatewayCommandInput, UpdateGatewayCommandOutput>(
  _ep0,
  _mw0,
  "UpdateGateway",
  UpdateGateway$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateGatewayRequest;
      output: UpdateGatewayResponse;
    };
    sdk: {
      input: UpdateGatewayCommandInput;
      output: UpdateGatewayCommandOutput;
    };
  };
}
