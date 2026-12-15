// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteSubdomainRequest } from "../models/models_0";
import type { DeleteSubdomainResult } from "../models/models_1";
import { DeleteSubdomain$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteSubdomainCommand}.
 */
export interface DeleteSubdomainCommandInput extends DeleteSubdomainRequest {}
/**
 * @public
 *
 * The output of {@link DeleteSubdomainCommand}.
 */
export interface DeleteSubdomainCommandOutput extends DeleteSubdomainResult, __MetadataBearer {}

/**
 * Deletes a Lightsail subdomain.
 *
 * The subdomain must be in the `UNATTACHED` or `CREATE_FAILED` state. To delete a subdomain that's associated with a resource, first
 * disassociate it by using the `UpdateSubdomainAssociation` action.
 *
 * When you delete a top-level subdomain that has nested subdomains, the nested subdomains continue to work, and the top-level subdomain
 * changes to the `IMPLICIT` state.
 *
 * > **Note:** After you delete a subdomain that was associated with a resource, the subdomain isn't available to other accounts for at
 * > least 30 days.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { LightsailClient, DeleteSubdomainCommand } from "@aws-sdk/client-lightsail"; // ES Modules import
 * // const { LightsailClient, DeleteSubdomainCommand } = require("@aws-sdk/client-lightsail"); // CommonJS import
 * // import type { LightsailClientConfig } from "@aws-sdk/client-lightsail";
 * const config = {}; // type is LightsailClientConfig
 * const client = new LightsailClient(config);
 * const input = { // DeleteSubdomainRequest
 *   subdomainName: "STRING_VALUE", // required
 * };
 * const command = new DeleteSubdomainCommand(input);
 * const response = await client.send(command);
 * // { // DeleteSubdomainResult
 * //   subdomain: { // Subdomain
 * //     subdomainName: "STRING_VALUE",
 * //     arn: "STRING_VALUE",
 * //     fqdn: "STRING_VALUE",
 * //     depth: Number("int"),
 * //     state: "CREATING" || "CREATE_FAILED" || "UNATTACHED" || "ATTACHING" || "ATTACHED" || "DETACHING" || "TRANSFERRING" || "IMPLICIT",
 * //     attachedResource: { // SubdomainAttachableResource
 * //       arn: "STRING_VALUE",
 * //       name: "STRING_VALUE",
 * //       attachedAt: new Date("TIMESTAMP"),
 * //     },
 * //     attachingResource: {
 * //       arn: "STRING_VALUE",
 * //       name: "STRING_VALUE",
 * //       attachedAt: new Date("TIMESTAMP"),
 * //     },
 * //     location: { // ResourceLocation
 * //       availabilityZone: "STRING_VALUE",
 * //       regionName: "us-east-1" || "us-east-2" || "us-west-1" || "us-west-2" || "eu-west-1" || "eu-west-2" || "eu-west-3" || "eu-central-1" || "eu-north-1" || "eu-south-2" || "ca-central-1" || "ap-east-1" || "ap-south-1" || "ap-southeast-1" || "ap-southeast-2" || "ap-northeast-1" || "ap-northeast-2" || "ap-southeast-3" || "ap-southeast-5" || "sa-east-1",
 * //     },
 * //     createdAt: new Date("TIMESTAMP"),
 * //     parentFqdn: "STRING_VALUE",
 * //     children: [ // SubdomainList
 * //       {
 * //         subdomainName: "STRING_VALUE",
 * //         arn: "STRING_VALUE",
 * //         fqdn: "STRING_VALUE",
 * //         depth: Number("int"),
 * //         state: "CREATING" || "CREATE_FAILED" || "UNATTACHED" || "ATTACHING" || "ATTACHED" || "DETACHING" || "TRANSFERRING" || "IMPLICIT",
 * //         attachedResource: {
 * //           arn: "STRING_VALUE",
 * //           name: "STRING_VALUE",
 * //           attachedAt: new Date("TIMESTAMP"),
 * //         },
 * //         attachingResource: {
 * //           arn: "STRING_VALUE",
 * //           name: "STRING_VALUE",
 * //           attachedAt: new Date("TIMESTAMP"),
 * //         },
 * //         location: {
 * //           availabilityZone: "STRING_VALUE",
 * //           regionName: "us-east-1" || "us-east-2" || "us-west-1" || "us-west-2" || "eu-west-1" || "eu-west-2" || "eu-west-3" || "eu-central-1" || "eu-north-1" || "eu-south-2" || "ca-central-1" || "ap-east-1" || "ap-south-1" || "ap-southeast-1" || "ap-southeast-2" || "ap-northeast-1" || "ap-northeast-2" || "ap-southeast-3" || "ap-southeast-5" || "sa-east-1",
 * //         },
 * //         createdAt: new Date("TIMESTAMP"),
 * //         parentFqdn: "STRING_VALUE",
 * //         children: [
 * //           "<Subdomain>",
 * //         ],
 * //         tags: [ // TagList
 * //           { // Tag
 * //             key: "STRING_VALUE",
 * //             value: "STRING_VALUE",
 * //           },
 * //         ],
 * //       },
 * //     ],
 * //     tags: [
 * //       {
 * //         key: "STRING_VALUE",
 * //         value: "STRING_VALUE",
 * //       },
 * //     ],
 * //   },
 * //   operation: { // Operation
 * //     id: "STRING_VALUE",
 * //     resourceName: "STRING_VALUE",
 * //     resourceType: "ContainerService" || "Instance" || "StaticIp" || "KeyPair" || "InstanceSnapshot" || "Domain" || "PeeredVpc" || "LoadBalancer" || "LoadBalancerTlsCertificate" || "Disk" || "DiskSnapshot" || "RelationalDatabase" || "RelationalDatabaseSnapshot" || "ExportSnapshotRecord" || "CloudFormationStackRecord" || "Alarm" || "ContactMethod" || "Distribution" || "Certificate" || "Bucket" || "Subdomain",
 * //     createdAt: new Date("TIMESTAMP"),
 * //     location: {
 * //       availabilityZone: "STRING_VALUE",
 * //       regionName: "us-east-1" || "us-east-2" || "us-west-1" || "us-west-2" || "eu-west-1" || "eu-west-2" || "eu-west-3" || "eu-central-1" || "eu-north-1" || "eu-south-2" || "ca-central-1" || "ap-east-1" || "ap-south-1" || "ap-southeast-1" || "ap-southeast-2" || "ap-northeast-1" || "ap-northeast-2" || "ap-southeast-3" || "ap-southeast-5" || "sa-east-1",
 * //     },
 * //     isTerminal: true || false,
 * //     operationDetails: "STRING_VALUE",
 * //     operationType: "DeleteKnownHostKeys" || "DeleteInstance" || "CreateInstance" || "StopInstance" || "StartInstance" || "RebootInstance" || "OpenInstancePublicPorts" || "PutInstancePublicPorts" || "CloseInstancePublicPorts" || "AllocateStaticIp" || "ReleaseStaticIp" || "AttachStaticIp" || "DetachStaticIp" || "UpdateDomainEntry" || "DeleteDomainEntry" || "CreateDomain" || "DeleteDomain" || "CreateInstanceSnapshot" || "DeleteInstanceSnapshot" || "CreateInstancesFromSnapshot" || "CreateLoadBalancer" || "DeleteLoadBalancer" || "AttachInstancesToLoadBalancer" || "DetachInstancesFromLoadBalancer" || "UpdateLoadBalancerAttribute" || "CreateLoadBalancerTlsCertificate" || "DeleteLoadBalancerTlsCertificate" || "AttachLoadBalancerTlsCertificate" || "CreateDisk" || "DeleteDisk" || "AttachDisk" || "DetachDisk" || "CreateDiskSnapshot" || "DeleteDiskSnapshot" || "CreateDiskFromSnapshot" || "CreateRelationalDatabase" || "UpdateRelationalDatabase" || "DeleteRelationalDatabase" || "CreateRelationalDatabaseFromSnapshot" || "CreateRelationalDatabaseSnapshot" || "DeleteRelationalDatabaseSnapshot" || "UpdateRelationalDatabaseParameters" || "StartRelationalDatabase" || "RebootRelationalDatabase" || "StopRelationalDatabase" || "EnableAddOn" || "DisableAddOn" || "PutAlarm" || "GetAlarms" || "DeleteAlarm" || "TestAlarm" || "CreateContactMethod" || "GetContactMethods" || "SendContactMethodVerification" || "DeleteContactMethod" || "CreateDistribution" || "UpdateDistribution" || "DeleteDistribution" || "ResetDistributionCache" || "AttachCertificateToDistribution" || "DetachCertificateFromDistribution" || "UpdateDistributionBundle" || "SetIpAddressType" || "CreateCertificate" || "DeleteCertificate" || "CreateContainerService" || "UpdateContainerService" || "DeleteContainerService" || "CreateContainerServiceDeployment" || "CreateContainerServiceRegistryLogin" || "RegisterContainerImage" || "DeleteContainerImage" || "CreateBucket" || "DeleteBucket" || "CreateBucketAccessKey" || "DeleteBucketAccessKey" || "UpdateBucketBundle" || "UpdateBucket" || "SetResourceAccessForBucket" || "UpdateInstanceMetadataOptions" || "StartGUISession" || "StopGUISession" || "SetupInstanceHttps" || "GetProfile" || "CreateSubdomain" || "UpdateSubdomainAssociation" || "DeleteSubdomain",
 * //     status: "NotStarted" || "Started" || "Failed" || "Completed" || "Succeeded",
 * //     statusChangedAt: new Date("TIMESTAMP"),
 * //     errorCode: "STRING_VALUE",
 * //     errorDetails: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param DeleteSubdomainCommandInput - {@link DeleteSubdomainCommandInput}
 * @returns {@link DeleteSubdomainCommandOutput}
 * @see {@link DeleteSubdomainCommandInput} for command's `input` shape.
 * @see {@link DeleteSubdomainCommandOutput} for command's `response` shape.
 * @see {@link LightsailClientResolvedConfig | config} for LightsailClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * Lightsail throws this exception when the user cannot be authenticated or uses invalid credentials to access a resource.
 *
 * @throws {@link InvalidInputException} (client fault)
 *
 * Lightsail throws this exception when user input does not conform to the validation rules of an input field.
 *
 * > **Note:** Domain and distribution APIs are only available in the N. Virginia (`us-east-1`) Amazon Web Services Region. Please set
 * > your Amazon Web Services Region configuration to `us-east-1` to create, view, or edit these resources.
 *
 * @throws {@link NotFoundException} (client fault)
 *
 * Lightsail throws this exception when it cannot find a resource.
 *
 * @throws {@link OperationFailureException} (client fault)
 *
 * Lightsail throws this exception when an operation fails to execute.
 *
 * @throws {@link ServiceException} (server fault)
 *
 * A general service exception.
 *
 * @throws {@link UnauthenticatedException} (client fault)
 *
 * Lightsail throws this exception when the user has not been authenticated.
 *
 * @throws {@link LightsailServiceException}
 *
 * Base exception class for all service exceptions from Lightsail service.
 *
 * @public
 */
export class DeleteSubdomainCommand extends command<DeleteSubdomainCommandInput, DeleteSubdomainCommandOutput>(
  _ep0,
  _mw0,
  "DeleteSubdomain",
  DeleteSubdomain$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteSubdomainRequest;
      output: DeleteSubdomainResult;
    };
    sdk: {
      input: DeleteSubdomainCommandInput;
      output: DeleteSubdomainCommandOutput;
    };
  };
}
