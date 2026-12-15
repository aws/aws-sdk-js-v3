// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateMountTargetRequest, MountTargetDescription } from "../models/models_0";
import { CreateMountTarget$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateMountTargetCommand}.
 */
export interface CreateMountTargetCommandInput extends CreateMountTargetRequest {}
/**
 * @public
 *
 * The output of {@link CreateMountTargetCommand}.
 */
export interface CreateMountTargetCommandOutput extends MountTargetDescription, __MetadataBearer {}

/**
 * Creates a mount target for a file system. You can then mount the file system on EC2 instances by using the mount target. For more
 * information about mount targets, see [Managing mount targets](https://docs.aws.amazon.com/efs/latest/ug/accessing-fs.html).
 *
 * To create a mount target for an EFS file system, the file system's lifecycle state must be `available`. For more information, see
 * DescribeFileSystems.
 *
 * After creating the mount target, Amazon EFS returns a response that includes a `MountTargetId` and an IP address (`IpAddress` or
 * `Ipv6Address`). You use this IP address when mounting the file system in an EC2 instance. You can also use the mount target's DNS name
 * when mounting the file system. The EC2 instance on which you mount the file system by using the mount target can resolve the mount
 * target's DNS name to its IP address. For more information, see [How Amazon EFS
 * works](https://docs.aws.amazon.com/efs/latest/ug/how-it-works.html).
 *
 * Note that you can create mount targets for a file system in only one VPC, and there can be only one mount target per Availability Zone.
 * For more information, see [Creating mount
 * targets](https://docs.aws.amazon.com/efs/latest/ug/manage-fs-access-create-delete-mount-targets.html).
 *
 * If the request satisfies the requirements, Amazon EFS does the following:
 *
 * - Creates a new mount target in the specified subnet.
 * - Creates a new network interface in the subnet with the folowing:
 *
 *   - The description `Mount target fsmt-id for file system fs-id` where `fsmt-id` is the mount target ID, and `fs-id` is the
 *     `FileSystemId`.
 *   - The `requesterManaged` property of the network interface set to `true`, and the `requesterId` value set to `EFS`.
 *
 *   Each mount target has one corresponding requester-managed EC2 network interface. After the network interface is created, Amazon EFS
 *   sets the `NetworkInterfaceId` field in the mount target's description to the network interface ID, and the IP address to its address.
 *   If network interface creation fails, the entire `CreateMountTarget` operation fails.
 *
 * > **Note:** The `CreateMountTarget` call returns only after creating the network interface, but while the mount target state is still
 * > `creating`, you can check the mount target creation status by calling the DescribeMountTargets operation, which among other things
 * > returns the mount target state.
 *
 * This operation requires permissions for the following action on the file system:
 *
 * - `elasticfilesystem:CreateMountTarget`
 *
 * Unless you use the [Amazon EFS service-linked role](https://docs.aws.amazon.com/efs/latest/ug/using-service-linked-roles.html), which
 * performs these actions on your behalf by default, this operation also requires permissions for the following Amazon EC2 actions:
 *
 * - `ec2:DescribeSubnets`
 * - `ec2:DescribeNetworkInterfaces`
 * - `ec2:CreateNetworkInterface`
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EFSClient, CreateMountTargetCommand } from "@aws-sdk/client-efs"; // ES Modules import
 * // const { EFSClient, CreateMountTargetCommand } = require("@aws-sdk/client-efs"); // CommonJS import
 * // import type { EFSClientConfig } from "@aws-sdk/client-efs";
 * const config = {}; // type is EFSClientConfig
 * const client = new EFSClient(config);
 * const input = { // CreateMountTargetRequest
 *   FileSystemId: "STRING_VALUE", // required
 *   SubnetId: "STRING_VALUE", // required
 *   IpAddress: "STRING_VALUE",
 *   Ipv6Address: "STRING_VALUE",
 *   IpAddressType: "IPV4_ONLY" || "IPV6_ONLY" || "DUAL_STACK",
 *   SecurityGroups: [ // SecurityGroups
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new CreateMountTargetCommand(input);
 * const response = await client.send(command);
 * // { // MountTargetDescription
 * //   OwnerId: "STRING_VALUE",
 * //   MountTargetId: "STRING_VALUE", // required
 * //   FileSystemId: "STRING_VALUE", // required
 * //   SubnetId: "STRING_VALUE", // required
 * //   LifeCycleState: "creating" || "available" || "updating" || "deleting" || "deleted" || "error", // required
 * //   IpAddress: "STRING_VALUE",
 * //   Ipv6Address: "STRING_VALUE",
 * //   NetworkInterfaceId: "STRING_VALUE",
 * //   AvailabilityZoneId: "STRING_VALUE",
 * //   AvailabilityZoneName: "STRING_VALUE",
 * //   VpcId: "STRING_VALUE",
 * //   StatusMessage: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param CreateMountTargetCommandInput - {@link CreateMountTargetCommandInput}
 * @returns {@link CreateMountTargetCommandOutput}
 * @see {@link CreateMountTargetCommandInput} for command's `input` shape.
 * @see {@link CreateMountTargetCommandOutput} for command's `response` shape.
 * @see {@link EFSClientResolvedConfig | config} for EFSClient's `config` shape.
 *
 * @throws {@link AvailabilityZonesMismatch} (client fault)
 *
 * Returned if the Availability Zone that was specified for the mount target is different from the file system's Availability Zone. For
 * more information, see [Regional and One Zone storage redundancy](https://docs.aws.amazon.com/efs/latest/ug/accessing-fs).
 *
 * @throws {@link BadRequest} (client fault)
 *
 * Returned if the request is malformed or contains an error such as an invalid parameter value or a missing required parameter.
 *
 * @throws {@link FileSystemNotFound} (client fault)
 *
 * Returned if the specified `FileSystemId` value doesn't exist in the requester's Amazon Web Services account.
 *
 * @throws {@link IncorrectFileSystemLifeCycleState} (client fault)
 *
 * Returned if the file system's lifecycle state is not "available".
 *
 * @throws {@link InternalServerError} (server fault)
 *
 * Returned if an error occurred on the server side.
 *
 * @throws {@link IpAddressInUse} (client fault)
 *
 * Returned if the request specified an IP address (`IpAddress` or `Ipv6Address`) that is already in use in the subnet.
 *
 * @throws {@link MountTargetConflict} (client fault)
 *
 * Returned if the mount target would violate one of the specified restrictions based on the file system's existing mount targets.
 *
 * @throws {@link NetworkInterfaceLimitExceeded} (client fault)
 *
 * The calling account has reached the limit for elastic network interfaces for the specific Amazon Web Services Region. Either delete
 * some network interfaces or request that the account quota be raised. For more information, see [Amazon VPC
 * Quotas](https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html) in the *Amazon VPC User Guide* (see the **Network
 * interfaces per Region** entry in the **Network interfaces** table).
 *
 * @throws {@link NoFreeAddressesInSubnet} (client fault)
 *
 * Returned no `IpAddress` or `Ipv6Address` was provided in the request and there are no free IP addresses in the specified subnet.
 *
 * @throws {@link SecurityGroupLimitExceeded} (client fault)
 *
 * Returned if the number of `SecurityGroups` specified in the request is greater than the limit, which is based on account quota. Either
 * delete some security groups or request that the account quota be raised. For more information, see [Amazon VPC
 * Quotas](https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html) in the *Amazon VPC User Guide* (see the **Security
 * Groups** table).
 *
 * @throws {@link SecurityGroupNotFound} (client fault)
 *
 * Returned if one of the specified security groups doesn't exist in the subnet's virtual private cloud (VPC).
 *
 * @throws {@link SubnetNotFound} (client fault)
 *
 * Returned if there is no subnet with ID `SubnetId` provided in the request.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * Returned when the `CreateAccessPoint` API action is called too quickly and the number of Access Points on the file system is nearing
 * the [limit of 120](https://docs.aws.amazon.com/efs/latest/ug/limits.html#limits-efs-resources-per-account-per-region).
 *
 * @throws {@link UnsupportedAvailabilityZone} (client fault)
 *
 * Returned if the requested Amazon EFS functionality is not available in the specified Availability Zone.
 *
 * @throws {@link EFSServiceException}
 *
 * Base exception class for all service exceptions from EFS service.
 *
 * @example To create a new mount target
 * ```javascript
 * // This operation creates a new mount target for an EFS file system.
 * const input = {
 *   FileSystemId: "fs-01234567",
 *   SubnetId: "subnet-1234abcd"
 * };
 * const command = new CreateMountTargetCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   FileSystemId: "fs-01234567",
 *   IpAddress: "192.0.0.2",
 *   LifeCycleState: "creating",
 *   MountTargetId: "fsmt-12340abc",
 *   NetworkInterfaceId: "eni-cedf6789",
 *   OwnerId: "012345678912",
 *   SubnetId: "subnet-1234abcd"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateMountTargetCommand extends command<CreateMountTargetCommandInput, CreateMountTargetCommandOutput>(
  _ep0,
  _mw0,
  "CreateMountTarget",
  CreateMountTarget$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateMountTargetRequest;
      output: MountTargetDescription;
    };
    sdk: {
      input: CreateMountTargetCommandInput;
      output: CreateMountTargetCommandOutput;
    };
  };
}
