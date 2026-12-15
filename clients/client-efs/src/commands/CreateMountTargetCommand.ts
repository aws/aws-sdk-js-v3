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
 * <p>Creates a mount target for a file system. You can then mount the file system on EC2
 *       instances by using the mount target. For more information about mount targets, see <a href="https://docs.aws.amazon.com/efs/latest/ug/accessing-fs.html">Managing mount targets</a>. </p>
 *          <p>To create a mount target for an EFS file system, the file system's
 *       lifecycle state must be <code>available</code>. For more information, see <a>DescribeFileSystems</a>.</p>
 *          <p>After creating the mount target, Amazon EFS returns a response that includes a
 *         <code>MountTargetId</code> and an IP address (<code>IpAddress</code> or
 *         <code>Ipv6Address</code>). You use this IP address when mounting the file system in an
 *       EC2 instance. You can also use the mount target's DNS name when mounting the file
 *       system. The EC2 instance on which you mount the file system by using the mount target
 *       can resolve the mount target's DNS name to its IP address. For more information, see
 *         <a href="https://docs.aws.amazon.com/efs/latest/ug/how-it-works.html">How Amazon EFS
 *         works</a>. </p>
 *          <p>Note that you can create mount targets for a file system in only one VPC, and there can be
 *       only one mount target per Availability Zone. For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/manage-fs-access-create-delete-mount-targets.html">Creating mount
 *         targets</a>.</p>
 *          <p>If the request satisfies the requirements, Amazon EFS does the following:</p>
 *          <ul>
 *             <li>
 *                <p>Creates a new mount target in the specified subnet.</p>
 *             </li>
 *             <li>
 *                <p>Creates a new network interface in the subnet with the folowing:</p>
 *                <ul>
 *                   <li>
 *                      <p>The description <code>Mount target <i>fsmt-id</i> for file system
 *                   <i>fs-id</i>
 *                         </code> where <code>
 *                            <i>fsmt-id</i>
 *                         </code> is the mount target ID, and <code>
 *                            <i>fs-id</i>
 *                         </code> is the <code>FileSystemId</code>.</p>
 *                   </li>
 *                   <li>
 *                      <p>The <code>requesterManaged</code> property of the network interface set to
 *                 <code>true</code>, and the <code>requesterId</code> value set to
 *               <code>EFS</code>.</p>
 *                   </li>
 *                </ul>
 *                <p>Each mount target has one corresponding requester-managed EC2 network
 *           interface. After the network interface is created, Amazon EFS sets the
 *             <code>NetworkInterfaceId</code> field in the mount target's description to the
 *           network interface ID, and the IP address to its address. If network interface creation
 *           fails, the entire <code>CreateMountTarget</code> operation fails.</p>
 *             </li>
 *          </ul>
 *          <note>
 *             <p>The <code>CreateMountTarget</code> call returns only after creating the network
 *         interface, but while the mount target state is still <code>creating</code>, you can check
 *         the mount target creation status by calling the <a>DescribeMountTargets</a> operation, which among other things returns the mount
 *         target state.</p>
 *          </note>
 *          <p>This operation requires permissions for the following action on the file
 *       system:</p>
 *          <ul>
 *             <li>
 *                <p>
 *                   <code>elasticfilesystem:CreateMountTarget</code>
 *                </p>
 *             </li>
 *          </ul>
 *          <p>Unless you use the <a href="https://docs.aws.amazon.com/efs/latest/ug/using-service-linked-roles.html">Amazon EFS service-linked
 *       role</a>, which performs these actions on
 *       your behalf by default, this operation also requires permissions for the following Amazon
 *       EC2 actions:</p>
 *          <ul>
 *             <li>
 *                <p>
 *                   <code>ec2:DescribeSubnets</code>
 *                </p>
 *             </li>
 *             <li>
 *                <p>
 *                   <code>ec2:DescribeNetworkInterfaces</code>
 *                </p>
 *             </li>
 *             <li>
 *                <p>
 *                   <code>ec2:CreateNetworkInterface</code>
 *                </p>
 *             </li>
 *          </ul>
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
 *  <p>Returned if the Availability Zone that was specified for the mount target is
 *             different from the file system's Availability Zone.
 *             For more information, see <a href="https://docs.aws.amazon.com/efs/latest/ug/accessing-fs">Regional and One Zone storage redundancy</a>.</p>
 *
 * @throws {@link BadRequest} (client fault)
 *  <p>Returned if the request is malformed or contains an error such as an invalid
 *             parameter value or a missing required parameter.</p>
 *
 * @throws {@link FileSystemNotFound} (client fault)
 *  <p>Returned if the specified <code>FileSystemId</code> value doesn't exist in the
 *             requester's Amazon Web Services account.</p>
 *
 * @throws {@link IncorrectFileSystemLifeCycleState} (client fault)
 *  <p>Returned if the file system's lifecycle state is not "available".</p>
 *
 * @throws {@link InternalServerError} (server fault)
 *  <p>Returned if an error occurred on the server side.</p>
 *
 * @throws {@link IpAddressInUse} (client fault)
 *  <p>Returned if the request specified an IP address (<code>IpAddress</code> or <code>Ipv6Address</code>) that is already in use
 *             in the subnet.</p>
 *
 * @throws {@link MountTargetConflict} (client fault)
 *  <p>Returned if the mount target would violate one of the specified restrictions based
 *             on the file system's existing mount targets.</p>
 *
 * @throws {@link NetworkInterfaceLimitExceeded} (client fault)
 *  <p>The calling account has reached the limit for elastic network interfaces for the
 *             specific Amazon Web Services Region. Either delete some network interfaces or request
 *             that the account quota be raised. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html">Amazon VPC Quotas</a>
 *             in the <i>Amazon VPC User Guide</i> (see the <b>Network
 *                 interfaces per Region</b> entry in the <b>Network
 *                 interfaces</b> table). </p>
 *
 * @throws {@link NoFreeAddressesInSubnet} (client fault)
 *  <p>Returned no <code>IpAddress</code> or <code>Ipv6Address</code> was provided in the request and there are
 *             no free IP addresses in the specified subnet.</p>
 *
 * @throws {@link SecurityGroupLimitExceeded} (client fault)
 *  <p>Returned if the number of <code>SecurityGroups</code> specified in the request is
 *             greater than the limit, which is based on account quota.  Either delete some security groups
 *             or request that the account quota be raised. For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html">Amazon VPC Quotas</a>
 *             in the <i>Amazon VPC User Guide</i> (see the <b>Security Groups</b>
 *             table).
 *         </p>
 *
 * @throws {@link SecurityGroupNotFound} (client fault)
 *  <p>Returned if one of the specified security groups doesn't exist in the subnet's
 *             virtual private cloud (VPC).</p>
 *
 * @throws {@link SubnetNotFound} (client fault)
 *  <p>Returned if there is no subnet with ID <code>SubnetId</code> provided in the
 *             request.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>Returned when the <code>CreateAccessPoint</code> API action is called too quickly and
 *             the number of Access Points on the file system is nearing the
 *             <a href="https://docs.aws.amazon.com/efs/latest/ug/limits.html#limits-efs-resources-per-account-per-region">limit of 120</a>.</p>
 *
 * @throws {@link UnsupportedAvailabilityZone} (client fault)
 *  <p>Returned if the requested Amazon EFS functionality is not available in the specified Availability Zone.</p>
 *
 * @throws {@link EFSServiceException}
 * <p>Base exception class for all service exceptions from EFS service.</p>
 *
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
