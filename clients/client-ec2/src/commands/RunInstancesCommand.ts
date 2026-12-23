// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { Reservation } from "../models/models_4";
import type { RunInstancesRequest } from "../models/models_8";
import { RunInstances$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link RunInstancesCommand}.
 */
export interface RunInstancesCommandInput extends RunInstancesRequest {}
/**
 * @public
 *
 * The output of {@link RunInstancesCommand}.
 */
export interface RunInstancesCommandOutput extends Reservation, __MetadataBearer {}

/**
 * Launches the specified number of instances using an AMI for which you have permissions.
 *
 * You can specify a number of options, or leave the default options. The following rules apply:
 *
 * - If you don't specify a subnet ID, we choose a default subnet from your default VPC for you. If you don't have a default VPC, you must
 *   specify a subnet ID in the request.
 * - All instances have a network interface with a primary private IPv4 address. If you don't specify this address, we choose one from the
 *   IPv4 range of your subnet.
 * - Not all instance types support IPv6 addresses. For more information, see [Instance
 *   types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html).
 * - If you don't specify a security group ID, we use the default security group for the VPC. For more information, see [Security
 *   groups](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-network-security.html).
 * - If any of the AMIs have a product code attached for which the user has not subscribed, the request fails.
 * - You can no longer launch an instance from an Amazon S3-backed AMI. The request fails with the `UnsupportedOperation` error and the
 *   following message: `Amazon S3-backed AMI ami-id can no longer be used to launch instances. Use an Amazon EBS-backed AMI instead.`
 *   Amazon EC2 returns the same error when you specify `DryRun`. This restriction applies whether you specify the AMI directly on the
 *   request or through a launch template.
 *
 * You can create a [launch template](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-templates.html), which is a resource
 * that contains the parameters to launch an instance. When you launch an instance using RunInstances, you can specify the launch template
 * instead of specifying the launch parameters.
 *
 * To ensure faster instance launches, break up large requests into smaller batches. For example, create five separate launch requests for
 * 100 instances each instead of one launch request for 500 instances.
 *
 * `RunInstances` is subject to both request rate limiting and resource rate limiting. For more information, see [Request
 * throttling](https://docs.aws.amazon.com/ec2/latest/devguide/ec2-api-throttling.html).
 *
 * An instance is ready for you to use when it's in the `running` state. You can check the state of your instance using DescribeInstances.
 * You can tag instances and EBS volumes during launch, after launch, or both. For more information, see CreateTags and [Tagging your
 * Amazon EC2 resources](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html).
 *
 * Linux instances have access to the public key of the key pair at boot. You can use this key to provide secure access to the instance.
 * Amazon EC2 public images use this feature to provide secure access without passwords. For more information, see [Key
 * pairs](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html).
 *
 * For troubleshooting, see [What to do if an instance immediately
 * terminates](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_InstanceStraightToTerminated.html), and [Troubleshooting
 * connecting to your instance](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html).
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, RunInstancesCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, RunInstancesCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // RunInstancesRequest
 *   BlockDeviceMappings: [ // BlockDeviceMappingRequestList
 *     { // BlockDeviceMapping
 *       Ebs: { // EbsBlockDevice
 *         DeleteOnTermination: true || false,
 *         Iops: Number("int"),
 *         SnapshotId: "STRING_VALUE",
 *         VolumeSize: Number("int"),
 *         VolumeType: "standard" || "io1" || "io2" || "gp2" || "sc1" || "st1" || "gp3" || "gp3a" || "io2a",
 *         KmsKeyId: "STRING_VALUE",
 *         Throughput: Number("int"),
 *         OutpostArn: "STRING_VALUE",
 *         AvailabilityZone: "STRING_VALUE",
 *         MultiAvailabilityZoneConfiguration: { // MultiAvailabilityZoneVolumeConfiguration
 *           ConfigurationType: "multi-az-1",
 *           StandbyAvailabilityZones: [ // StandbyVolumeAvailabilityZoneList
 *             { // StandbyVolumeAvailabilityZone
 *               AvailabilityZone: "STRING_VALUE",
 *               AvailabilityZoneId: "STRING_VALUE",
 *             },
 *           ],
 *         },
 *         Encrypted: true || false,
 *         VolumeInitializationRate: Number("int"),
 *         AvailabilityZoneId: "STRING_VALUE",
 *         EbsCardIndex: Number("int"),
 *         VolumePlacement: { // VolumePlacement
 *           GroupId: "STRING_VALUE",
 *           PartitionNumber: Number("int"),
 *         },
 *       },
 *       NoDevice: "STRING_VALUE",
 *       DeviceName: "STRING_VALUE",
 *       VirtualName: "STRING_VALUE",
 *     },
 *   ],
 *   ImageId: "STRING_VALUE",
 *   InstanceType: "a1.medium" || "a1.large" || "a1.xlarge" || "a1.2xlarge" || "a1.4xlarge" || "a1.metal" || "c1.medium" || "c1.xlarge" || "c3.large" || "c3.xlarge" || "c3.2xlarge" || "c3.4xlarge" || "c3.8xlarge" || "c4.large" || "c4.xlarge" || "c4.2xlarge" || "c4.4xlarge" || "c4.8xlarge" || "c5.large" || "c5.xlarge" || "c5.2xlarge" || "c5.4xlarge" || "c5.9xlarge" || "c5.12xlarge" || "c5.18xlarge" || "c5.24xlarge" || "c5.metal" || "c5a.large" || "c5a.xlarge" || "c5a.2xlarge" || "c5a.4xlarge" || "c5a.8xlarge" || "c5a.12xlarge" || "c5a.16xlarge" || "c5a.24xlarge" || "c5ad.large" || "c5ad.xlarge" || "c5ad.2xlarge" || "c5ad.4xlarge" || "c5ad.8xlarge" || "c5ad.12xlarge" || "c5ad.16xlarge" || "c5ad.24xlarge" || "c5d.large" || "c5d.xlarge" || "c5d.2xlarge" || "c5d.4xlarge" || "c5d.9xlarge" || "c5d.12xlarge" || "c5d.18xlarge" || "c5d.24xlarge" || "c5d.metal" || "c5n.large" || "c5n.xlarge" || "c5n.2xlarge" || "c5n.4xlarge" || "c5n.9xlarge" || "c5n.18xlarge" || "c5n.metal" || "c6g.medium" || "c6g.large" || "c6g.xlarge" || "c6g.2xlarge" || "c6g.4xlarge" || "c6g.8xlarge" || "c6g.12xlarge" || "c6g.16xlarge" || "c6g.metal" || "c6gd.medium" || "c6gd.large" || "c6gd.xlarge" || "c6gd.2xlarge" || "c6gd.4xlarge" || "c6gd.8xlarge" || "c6gd.12xlarge" || "c6gd.16xlarge" || "c6gd.metal" || "c6gn.medium" || "c6gn.large" || "c6gn.xlarge" || "c6gn.2xlarge" || "c6gn.4xlarge" || "c6gn.8xlarge" || "c6gn.12xlarge" || "c6gn.16xlarge" || "c6i.large" || "c6i.xlarge" || "c6i.2xlarge" || "c6i.4xlarge" || "c6i.8xlarge" || "c6i.12xlarge" || "c6i.16xlarge" || "c6i.24xlarge" || "c6i.32xlarge" || "c6i.metal" || "cc1.4xlarge" || "cc2.8xlarge" || "cg1.4xlarge" || "cr1.8xlarge" || "d2.xlarge" || "d2.2xlarge" || "d2.4xlarge" || "d2.8xlarge" || "d3.xlarge" || "d3.2xlarge" || "d3.4xlarge" || "d3.8xlarge" || "d3en.xlarge" || "d3en.2xlarge" || "d3en.4xlarge" || "d3en.6xlarge" || "d3en.8xlarge" || "d3en.12xlarge" || "dl1.24xlarge" || "f1.2xlarge" || "f1.4xlarge" || "f1.16xlarge" || "g2.2xlarge" || "g2.8xlarge" || "g3.4xlarge" || "g3.8xlarge" || "g3.16xlarge" || "g3s.xlarge" || "g4ad.xlarge" || "g4ad.2xlarge" || "g4ad.4xlarge" || "g4ad.8xlarge" || "g4ad.16xlarge" || "g4dn.xlarge" || "g4dn.2xlarge" || "g4dn.4xlarge" || "g4dn.8xlarge" || "g4dn.12xlarge" || "g4dn.16xlarge" || "g4dn.metal" || "g5.xlarge" || "g5.2xlarge" || "g5.4xlarge" || "g5.8xlarge" || "g5.12xlarge" || "g5.16xlarge" || "g5.24xlarge" || "g5.48xlarge" || "g5g.xlarge" || "g5g.2xlarge" || "g5g.4xlarge" || "g5g.8xlarge" || "g5g.16xlarge" || "g5g.metal" || "hi1.4xlarge" || "hpc6a.48xlarge" || "hs1.8xlarge" || "h1.2xlarge" || "h1.4xlarge" || "h1.8xlarge" || "h1.16xlarge" || "i2.xlarge" || "i2.2xlarge" || "i2.4xlarge" || "i2.8xlarge" || "i3.large" || "i3.xlarge" || "i3.2xlarge" || "i3.4xlarge" || "i3.8xlarge" || "i3.16xlarge" || "i3.metal" || "i3en.large" || "i3en.xlarge" || "i3en.2xlarge" || "i3en.3xlarge" || "i3en.6xlarge" || "i3en.12xlarge" || "i3en.24xlarge" || "i3en.metal" || "im4gn.large" || "im4gn.xlarge" || "im4gn.2xlarge" || "im4gn.4xlarge" || "im4gn.8xlarge" || "im4gn.16xlarge" || "inf1.xlarge" || "inf1.2xlarge" || "inf1.6xlarge" || "inf1.24xlarge" || "is4gen.medium" || "is4gen.large" || "is4gen.xlarge" || "is4gen.2xlarge" || "is4gen.4xlarge" || "is4gen.8xlarge" || "m1.small" || "m1.medium" || "m1.large" || "m1.xlarge" || "m2.xlarge" || "m2.2xlarge" || "m2.4xlarge" || "m3.medium" || "m3.large" || "m3.xlarge" || "m3.2xlarge" || "m4.large" || "m4.xlarge" || "m4.2xlarge" || "m4.4xlarge" || "m4.10xlarge" || "m4.16xlarge" || "m5.large" || "m5.xlarge" || "m5.2xlarge" || "m5.4xlarge" || "m5.8xlarge" || "m5.12xlarge" || "m5.16xlarge" || "m5.24xlarge" || "m5.metal" || "m5a.large" || "m5a.xlarge" || "m5a.2xlarge" || "m5a.4xlarge" || "m5a.8xlarge" || "m5a.12xlarge" || "m5a.16xlarge" || "m5a.24xlarge" || "m5ad.large" || "m5ad.xlarge" || "m5ad.2xlarge" || "m5ad.4xlarge" || "m5ad.8xlarge" || "m5ad.12xlarge" || "m5ad.16xlarge" || "m5ad.24xlarge" || "m5d.large" || "m5d.xlarge" || "m5d.2xlarge" || "m5d.4xlarge" || "m5d.8xlarge" || "m5d.12xlarge" || "m5d.16xlarge" || "m5d.24xlarge" || "m5d.metal" || "m5dn.large" || "m5dn.xlarge" || "m5dn.2xlarge" || "m5dn.4xlarge" || "m5dn.8xlarge" || "m5dn.12xlarge" || "m5dn.16xlarge" || "m5dn.24xlarge" || "m5dn.metal" || "m5n.large" || "m5n.xlarge" || "m5n.2xlarge" || "m5n.4xlarge" || "m5n.8xlarge" || "m5n.12xlarge" || "m5n.16xlarge" || "m5n.24xlarge" || "m5n.metal" || "m5zn.large" || "m5zn.xlarge" || "m5zn.2xlarge" || "m5zn.3xlarge" || "m5zn.6xlarge" || "m5zn.12xlarge" || "m5zn.metal" || "m6a.large" || "m6a.xlarge" || "m6a.2xlarge" || "m6a.4xlarge" || "m6a.8xlarge" || "m6a.12xlarge" || "m6a.16xlarge" || "m6a.24xlarge" || "m6a.32xlarge" || "m6a.48xlarge" || "m6g.metal" || "m6g.medium" || "m6g.large" || "m6g.xlarge" || "m6g.2xlarge" || "m6g.4xlarge" || "m6g.8xlarge" || "m6g.12xlarge" || "m6g.16xlarge" || "m6gd.metal" || "m6gd.medium" || "m6gd.large" || "m6gd.xlarge" || "m6gd.2xlarge" || "m6gd.4xlarge" || "m6gd.8xlarge" || "m6gd.12xlarge" || "m6gd.16xlarge" || "m6i.large" || "m6i.xlarge" || "m6i.2xlarge" || "m6i.4xlarge" || "m6i.8xlarge" || "m6i.12xlarge" || "m6i.16xlarge" || "m6i.24xlarge" || "m6i.32xlarge" || "m6i.metal" || "mac1.metal" || "p2.xlarge" || "p2.8xlarge" || "p2.16xlarge" || "p3.2xlarge" || "p3.8xlarge" || "p3.16xlarge" || "p3dn.24xlarge" || "p4d.24xlarge" || "r3.large" || "r3.xlarge" || "r3.2xlarge" || "r3.4xlarge" || "r3.8xlarge" || "r4.large" || "r4.xlarge" || "r4.2xlarge" || "r4.4xlarge" || "r4.8xlarge" || "r4.16xlarge" || "r5.large" || "r5.xlarge" || "r5.2xlarge" || "r5.4xlarge" || "r5.8xlarge" || "r5.12xlarge" || "r5.16xlarge" || "r5.24xlarge" || "r5.metal" || "r5a.large" || "r5a.xlarge" || "r5a.2xlarge" || "r5a.4xlarge" || "r5a.8xlarge" || "r5a.12xlarge" || "r5a.16xlarge" || "r5a.24xlarge" || "r5ad.large" || "r5ad.xlarge" || "r5ad.2xlarge" || "r5ad.4xlarge" || "r5ad.8xlarge" || "r5ad.12xlarge" || "r5ad.16xlarge" || "r5ad.24xlarge" || "r5b.large" || "r5b.xlarge" || "r5b.2xlarge" || "r5b.4xlarge" || "r5b.8xlarge" || "r5b.12xlarge" || "r5b.16xlarge" || "r5b.24xlarge" || "r5b.metal" || "r5d.large" || "r5d.xlarge" || "r5d.2xlarge" || "r5d.4xlarge" || "r5d.8xlarge" || "r5d.12xlarge" || "r5d.16xlarge" || "r5d.24xlarge" || "r5d.metal" || "r5dn.large" || "r5dn.xlarge" || "r5dn.2xlarge" || "r5dn.4xlarge" || "r5dn.8xlarge" || "r5dn.12xlarge" || "r5dn.16xlarge" || "r5dn.24xlarge" || "r5dn.metal" || "r5n.large" || "r5n.xlarge" || "r5n.2xlarge" || "r5n.4xlarge" || "r5n.8xlarge" || "r5n.12xlarge" || "r5n.16xlarge" || "r5n.24xlarge" || "r5n.metal" || "r6g.medium" || "r6g.large" || "r6g.xlarge" || "r6g.2xlarge" || "r6g.4xlarge" || "r6g.8xlarge" || "r6g.12xlarge" || "r6g.16xlarge" || "r6g.metal" || "r6gd.medium" || "r6gd.large" || "r6gd.xlarge" || "r6gd.2xlarge" || "r6gd.4xlarge" || "r6gd.8xlarge" || "r6gd.12xlarge" || "r6gd.16xlarge" || "r6gd.metal" || "r6i.large" || "r6i.xlarge" || "r6i.2xlarge" || "r6i.4xlarge" || "r6i.8xlarge" || "r6i.12xlarge" || "r6i.16xlarge" || "r6i.24xlarge" || "r6i.32xlarge" || "r6i.metal" || "t1.micro" || "t2.nano" || "t2.micro" || "t2.small" || "t2.medium" || "t2.large" || "t2.xlarge" || "t2.2xlarge" || "t3.nano" || "t3.micro" || "t3.small" || "t3.medium" || "t3.large" || "t3.xlarge" || "t3.2xlarge" || "t3a.nano" || "t3a.micro" || "t3a.small" || "t3a.medium" || "t3a.large" || "t3a.xlarge" || "t3a.2xlarge" || "t4g.nano" || "t4g.micro" || "t4g.small" || "t4g.medium" || "t4g.large" || "t4g.xlarge" || "t4g.2xlarge" || "u-6tb1.56xlarge" || "u-6tb1.112xlarge" || "u-9tb1.112xlarge" || "u-12tb1.112xlarge" || "u-6tb1.metal" || "u-9tb1.metal" || "u-12tb1.metal" || "u-18tb1.metal" || "u-24tb1.metal" || "vt1.3xlarge" || "vt1.6xlarge" || "vt1.24xlarge" || "x1.16xlarge" || "x1.32xlarge" || "x1e.xlarge" || "x1e.2xlarge" || "x1e.4xlarge" || "x1e.8xlarge" || "x1e.16xlarge" || "x1e.32xlarge" || "x2iezn.2xlarge" || "x2iezn.4xlarge" || "x2iezn.6xlarge" || "x2iezn.8xlarge" || "x2iezn.12xlarge" || "x2iezn.metal" || "x2gd.medium" || "x2gd.large" || "x2gd.xlarge" || "x2gd.2xlarge" || "x2gd.4xlarge" || "x2gd.8xlarge" || "x2gd.12xlarge" || "x2gd.16xlarge" || "x2gd.metal" || "z1d.large" || "z1d.xlarge" || "z1d.2xlarge" || "z1d.3xlarge" || "z1d.6xlarge" || "z1d.12xlarge" || "z1d.metal" || "x2idn.16xlarge" || "x2idn.24xlarge" || "x2idn.32xlarge" || "x2iedn.xlarge" || "x2iedn.2xlarge" || "x2iedn.4xlarge" || "x2iedn.8xlarge" || "x2iedn.16xlarge" || "x2iedn.24xlarge" || "x2iedn.32xlarge" || "c6a.large" || "c6a.xlarge" || "c6a.2xlarge" || "c6a.4xlarge" || "c6a.8xlarge" || "c6a.12xlarge" || "c6a.16xlarge" || "c6a.24xlarge" || "c6a.32xlarge" || "c6a.48xlarge" || "c6a.metal" || "m6a.metal" || "i4i.large" || "i4i.xlarge" || "i4i.2xlarge" || "i4i.4xlarge" || "i4i.8xlarge" || "i4i.16xlarge" || "i4i.32xlarge" || "i4i.metal" || "x2idn.metal" || "x2iedn.metal" || "c7g.medium" || "c7g.large" || "c7g.xlarge" || "c7g.2xlarge" || "c7g.4xlarge" || "c7g.8xlarge" || "c7g.12xlarge" || "c7g.16xlarge" || "mac2.metal" || "c6id.large" || "c6id.xlarge" || "c6id.2xlarge" || "c6id.4xlarge" || "c6id.8xlarge" || "c6id.12xlarge" || "c6id.16xlarge" || "c6id.24xlarge" || "c6id.32xlarge" || "c6id.metal" || "m6id.large" || "m6id.xlarge" || "m6id.2xlarge" || "m6id.4xlarge" || "m6id.8xlarge" || "m6id.12xlarge" || "m6id.16xlarge" || "m6id.24xlarge" || "m6id.32xlarge" || "m6id.metal" || "r6id.large" || "r6id.xlarge" || "r6id.2xlarge" || "r6id.4xlarge" || "r6id.8xlarge" || "r6id.12xlarge" || "r6id.16xlarge" || "r6id.24xlarge" || "r6id.32xlarge" || "r6id.metal" || "r6a.large" || "r6a.xlarge" || "r6a.2xlarge" || "r6a.4xlarge" || "r6a.8xlarge" || "r6a.12xlarge" || "r6a.16xlarge" || "r6a.24xlarge" || "r6a.32xlarge" || "r6a.48xlarge" || "r6a.metal" || "p4de.24xlarge" || "u-3tb1.56xlarge" || "u-18tb1.112xlarge" || "u-24tb1.112xlarge" || "trn1.2xlarge" || "trn1.32xlarge" || "hpc6id.32xlarge" || "c6in.large" || "c6in.xlarge" || "c6in.2xlarge" || "c6in.4xlarge" || "c6in.8xlarge" || "c6in.12xlarge" || "c6in.16xlarge" || "c6in.24xlarge" || "c6in.32xlarge" || "m6in.large" || "m6in.xlarge" || "m6in.2xlarge" || "m6in.4xlarge" || "m6in.8xlarge" || "m6in.12xlarge" || "m6in.16xlarge" || "m6in.24xlarge" || "m6in.32xlarge" || "m6idn.large" || "m6idn.xlarge" || "m6idn.2xlarge" || "m6idn.4xlarge" || "m6idn.8xlarge" || "m6idn.12xlarge" || "m6idn.16xlarge" || "m6idn.24xlarge" || "m6idn.32xlarge" || "r6in.large" || "r6in.xlarge" || "r6in.2xlarge" || "r6in.4xlarge" || "r6in.8xlarge" || "r6in.12xlarge" || "r6in.16xlarge" || "r6in.24xlarge" || "r6in.32xlarge" || "r6idn.large" || "r6idn.xlarge" || "r6idn.2xlarge" || "r6idn.4xlarge" || "r6idn.8xlarge" || "r6idn.12xlarge" || "r6idn.16xlarge" || "r6idn.24xlarge" || "r6idn.32xlarge" || "c7g.metal" || "m7g.medium" || "m7g.large" || "m7g.xlarge" || "m7g.2xlarge" || "m7g.4xlarge" || "m7g.8xlarge" || "m7g.12xlarge" || "m7g.16xlarge" || "m7g.metal" || "r7g.medium" || "r7g.large" || "r7g.xlarge" || "r7g.2xlarge" || "r7g.4xlarge" || "r7g.8xlarge" || "r7g.12xlarge" || "r7g.16xlarge" || "r7g.metal" || "c6in.metal" || "m6in.metal" || "m6idn.metal" || "r6in.metal" || "r6idn.metal" || "inf2.xlarge" || "inf2.8xlarge" || "inf2.24xlarge" || "inf2.48xlarge" || "trn1n.32xlarge" || "i4g.large" || "i4g.xlarge" || "i4g.2xlarge" || "i4g.4xlarge" || "i4g.8xlarge" || "i4g.16xlarge" || "hpc7g.4xlarge" || "hpc7g.8xlarge" || "hpc7g.16xlarge" || "c7gn.medium" || "c7gn.large" || "c7gn.xlarge" || "c7gn.2xlarge" || "c7gn.4xlarge" || "c7gn.8xlarge" || "c7gn.12xlarge" || "c7gn.16xlarge" || "p5.48xlarge" || "m7i.large" || "m7i.xlarge" || "m7i.2xlarge" || "m7i.4xlarge" || "m7i.8xlarge" || "m7i.12xlarge" || "m7i.16xlarge" || "m7i.24xlarge" || "m7i.48xlarge" || "m7i-flex.large" || "m7i-flex.xlarge" || "m7i-flex.2xlarge" || "m7i-flex.4xlarge" || "m7i-flex.8xlarge" || "m7a.medium" || "m7a.large" || "m7a.xlarge" || "m7a.2xlarge" || "m7a.4xlarge" || "m7a.8xlarge" || "m7a.12xlarge" || "m7a.16xlarge" || "m7a.24xlarge" || "m7a.32xlarge" || "m7a.48xlarge" || "m7a.metal-48xl" || "hpc7a.12xlarge" || "hpc7a.24xlarge" || "hpc7a.48xlarge" || "hpc7a.96xlarge" || "c7gd.medium" || "c7gd.large" || "c7gd.xlarge" || "c7gd.2xlarge" || "c7gd.4xlarge" || "c7gd.8xlarge" || "c7gd.12xlarge" || "c7gd.16xlarge" || "m7gd.medium" || "m7gd.large" || "m7gd.xlarge" || "m7gd.2xlarge" || "m7gd.4xlarge" || "m7gd.8xlarge" || "m7gd.12xlarge" || "m7gd.16xlarge" || "r7gd.medium" || "r7gd.large" || "r7gd.xlarge" || "r7gd.2xlarge" || "r7gd.4xlarge" || "r7gd.8xlarge" || "r7gd.12xlarge" || "r7gd.16xlarge" || "r7a.medium" || "r7a.large" || "r7a.xlarge" || "r7a.2xlarge" || "r7a.4xlarge" || "r7a.8xlarge" || "r7a.12xlarge" || "r7a.16xlarge" || "r7a.24xlarge" || "r7a.32xlarge" || "r7a.48xlarge" || "c7i.large" || "c7i.xlarge" || "c7i.2xlarge" || "c7i.4xlarge" || "c7i.8xlarge" || "c7i.12xlarge" || "c7i.16xlarge" || "c7i.24xlarge" || "c7i.48xlarge" || "mac2-m2pro.metal" || "r7iz.large" || "r7iz.xlarge" || "r7iz.2xlarge" || "r7iz.4xlarge" || "r7iz.8xlarge" || "r7iz.12xlarge" || "r7iz.16xlarge" || "r7iz.32xlarge" || "c7a.medium" || "c7a.large" || "c7a.xlarge" || "c7a.2xlarge" || "c7a.4xlarge" || "c7a.8xlarge" || "c7a.12xlarge" || "c7a.16xlarge" || "c7a.24xlarge" || "c7a.32xlarge" || "c7a.48xlarge" || "c7a.metal-48xl" || "r7a.metal-48xl" || "r7i.large" || "r7i.xlarge" || "r7i.2xlarge" || "r7i.4xlarge" || "r7i.8xlarge" || "r7i.12xlarge" || "r7i.16xlarge" || "r7i.24xlarge" || "r7i.48xlarge" || "dl2q.24xlarge" || "mac2-m2.metal" || "i4i.12xlarge" || "i4i.24xlarge" || "c7i.metal-24xl" || "c7i.metal-48xl" || "m7i.metal-24xl" || "m7i.metal-48xl" || "r7i.metal-24xl" || "r7i.metal-48xl" || "r7iz.metal-16xl" || "r7iz.metal-32xl" || "c7gd.metal" || "m7gd.metal" || "r7gd.metal" || "g6.xlarge" || "g6.2xlarge" || "g6.4xlarge" || "g6.8xlarge" || "g6.12xlarge" || "g6.16xlarge" || "g6.24xlarge" || "g6.48xlarge" || "gr6.4xlarge" || "gr6.8xlarge" || "c7i-flex.large" || "c7i-flex.xlarge" || "c7i-flex.2xlarge" || "c7i-flex.4xlarge" || "c7i-flex.8xlarge" || "u7i-12tb.224xlarge" || "u7in-16tb.224xlarge" || "u7in-24tb.224xlarge" || "u7in-32tb.224xlarge" || "u7ib-12tb.224xlarge" || "c7gn.metal" || "r8g.medium" || "r8g.large" || "r8g.xlarge" || "r8g.2xlarge" || "r8g.4xlarge" || "r8g.8xlarge" || "r8g.12xlarge" || "r8g.16xlarge" || "r8g.24xlarge" || "r8g.48xlarge" || "r8g.metal-24xl" || "r8g.metal-48xl" || "mac2-m1ultra.metal" || "g6e.xlarge" || "g6e.2xlarge" || "g6e.4xlarge" || "g6e.8xlarge" || "g6e.12xlarge" || "g6e.16xlarge" || "g6e.24xlarge" || "g6e.48xlarge" || "c8g.medium" || "c8g.large" || "c8g.xlarge" || "c8g.2xlarge" || "c8g.4xlarge" || "c8g.8xlarge" || "c8g.12xlarge" || "c8g.16xlarge" || "c8g.24xlarge" || "c8g.48xlarge" || "c8g.metal-24xl" || "c8g.metal-48xl" || "m8g.medium" || "m8g.large" || "m8g.xlarge" || "m8g.2xlarge" || "m8g.4xlarge" || "m8g.8xlarge" || "m8g.12xlarge" || "m8g.16xlarge" || "m8g.24xlarge" || "m8g.48xlarge" || "m8g.metal-24xl" || "m8g.metal-48xl" || "x8g.medium" || "x8g.large" || "x8g.xlarge" || "x8g.2xlarge" || "x8g.4xlarge" || "x8g.8xlarge" || "x8g.12xlarge" || "x8g.16xlarge" || "x8g.24xlarge" || "x8g.48xlarge" || "x8g.metal-24xl" || "x8g.metal-48xl" || "i7ie.large" || "i7ie.xlarge" || "i7ie.2xlarge" || "i7ie.3xlarge" || "i7ie.6xlarge" || "i7ie.12xlarge" || "i7ie.18xlarge" || "i7ie.24xlarge" || "i7ie.48xlarge" || "i8g.large" || "i8g.xlarge" || "i8g.2xlarge" || "i8g.4xlarge" || "i8g.8xlarge" || "i8g.12xlarge" || "i8g.16xlarge" || "i8g.24xlarge" || "i8g.metal-24xl" || "u7i-6tb.112xlarge" || "u7i-8tb.112xlarge" || "u7inh-32tb.480xlarge" || "p5e.48xlarge" || "p5en.48xlarge" || "f2.12xlarge" || "f2.48xlarge" || "trn2.48xlarge" || "c7i-flex.12xlarge" || "c7i-flex.16xlarge" || "m7i-flex.12xlarge" || "m7i-flex.16xlarge" || "i7ie.metal-24xl" || "i7ie.metal-48xl" || "i8g.48xlarge" || "c8gd.medium" || "c8gd.large" || "c8gd.xlarge" || "c8gd.2xlarge" || "c8gd.4xlarge" || "c8gd.8xlarge" || "c8gd.12xlarge" || "c8gd.16xlarge" || "c8gd.24xlarge" || "c8gd.48xlarge" || "c8gd.metal-24xl" || "c8gd.metal-48xl" || "i7i.large" || "i7i.xlarge" || "i7i.2xlarge" || "i7i.4xlarge" || "i7i.8xlarge" || "i7i.12xlarge" || "i7i.16xlarge" || "i7i.24xlarge" || "i7i.48xlarge" || "i7i.metal-24xl" || "i7i.metal-48xl" || "p6-b200.48xlarge" || "m8gd.medium" || "m8gd.large" || "m8gd.xlarge" || "m8gd.2xlarge" || "m8gd.4xlarge" || "m8gd.8xlarge" || "m8gd.12xlarge" || "m8gd.16xlarge" || "m8gd.24xlarge" || "m8gd.48xlarge" || "m8gd.metal-24xl" || "m8gd.metal-48xl" || "r8gd.medium" || "r8gd.large" || "r8gd.xlarge" || "r8gd.2xlarge" || "r8gd.4xlarge" || "r8gd.8xlarge" || "r8gd.12xlarge" || "r8gd.16xlarge" || "r8gd.24xlarge" || "r8gd.48xlarge" || "r8gd.metal-24xl" || "r8gd.metal-48xl" || "c8gn.medium" || "c8gn.large" || "c8gn.xlarge" || "c8gn.2xlarge" || "c8gn.4xlarge" || "c8gn.8xlarge" || "c8gn.12xlarge" || "c8gn.16xlarge" || "c8gn.24xlarge" || "c8gn.48xlarge" || "c8gn.metal-24xl" || "c8gn.metal-48xl" || "f2.6xlarge" || "p6e-gb200.36xlarge" || "g6f.large" || "g6f.xlarge" || "g6f.2xlarge" || "g6f.4xlarge" || "gr6f.4xlarge" || "p5.4xlarge" || "r8i.large" || "r8i.xlarge" || "r8i.2xlarge" || "r8i.4xlarge" || "r8i.8xlarge" || "r8i.12xlarge" || "r8i.16xlarge" || "r8i.24xlarge" || "r8i.32xlarge" || "r8i.48xlarge" || "r8i.96xlarge" || "r8i.metal-48xl" || "r8i.metal-96xl" || "r8i-flex.large" || "r8i-flex.xlarge" || "r8i-flex.2xlarge" || "r8i-flex.4xlarge" || "r8i-flex.8xlarge" || "r8i-flex.12xlarge" || "r8i-flex.16xlarge" || "m8i.large" || "m8i.xlarge" || "m8i.2xlarge" || "m8i.4xlarge" || "m8i.8xlarge" || "m8i.12xlarge" || "m8i.16xlarge" || "m8i.24xlarge" || "m8i.32xlarge" || "m8i.48xlarge" || "m8i.96xlarge" || "m8i.metal-48xl" || "m8i.metal-96xl" || "m8i-flex.large" || "m8i-flex.xlarge" || "m8i-flex.2xlarge" || "m8i-flex.4xlarge" || "m8i-flex.8xlarge" || "m8i-flex.12xlarge" || "m8i-flex.16xlarge" || "i8ge.large" || "i8ge.xlarge" || "i8ge.2xlarge" || "i8ge.3xlarge" || "i8ge.6xlarge" || "i8ge.12xlarge" || "i8ge.18xlarge" || "i8ge.24xlarge" || "i8ge.48xlarge" || "i8ge.metal-24xl" || "i8ge.metal-48xl" || "mac-m4.metal" || "mac-m4pro.metal" || "r8gn.medium" || "r8gn.large" || "r8gn.xlarge" || "r8gn.2xlarge" || "r8gn.4xlarge" || "r8gn.8xlarge" || "r8gn.12xlarge" || "r8gn.16xlarge" || "r8gn.24xlarge" || "r8gn.48xlarge" || "r8gn.metal-24xl" || "r8gn.metal-48xl" || "c8i.large" || "c8i.xlarge" || "c8i.2xlarge" || "c8i.4xlarge" || "c8i.8xlarge" || "c8i.12xlarge" || "c8i.16xlarge" || "c8i.24xlarge" || "c8i.32xlarge" || "c8i.48xlarge" || "c8i.96xlarge" || "c8i.metal-48xl" || "c8i.metal-96xl" || "c8i-flex.large" || "c8i-flex.xlarge" || "c8i-flex.2xlarge" || "c8i-flex.4xlarge" || "c8i-flex.8xlarge" || "c8i-flex.12xlarge" || "c8i-flex.16xlarge" || "r8gb.medium" || "r8gb.large" || "r8gb.xlarge" || "r8gb.2xlarge" || "r8gb.4xlarge" || "r8gb.8xlarge" || "r8gb.12xlarge" || "r8gb.16xlarge" || "r8gb.24xlarge" || "r8gb.metal-24xl" || "m8a.medium" || "m8a.large" || "m8a.xlarge" || "m8a.2xlarge" || "m8a.4xlarge" || "m8a.8xlarge" || "m8a.12xlarge" || "m8a.16xlarge" || "m8a.24xlarge" || "m8a.48xlarge" || "m8a.metal-24xl" || "m8a.metal-48xl" || "trn2.3xlarge" || "r8a.medium" || "r8a.large" || "r8a.xlarge" || "r8a.2xlarge" || "r8a.4xlarge" || "r8a.8xlarge" || "r8a.12xlarge" || "r8a.16xlarge" || "r8a.24xlarge" || "r8a.48xlarge" || "r8a.metal-24xl" || "r8a.metal-48xl" || "p6-b300.48xlarge" || "c8a.medium" || "c8a.large" || "c8a.xlarge" || "c8a.2xlarge" || "c8a.4xlarge" || "c8a.8xlarge" || "c8a.12xlarge" || "c8a.16xlarge" || "c8a.24xlarge" || "c8a.48xlarge" || "c8a.metal-24xl" || "c8a.metal-48xl" || "c8gb.12xlarge" || "c8gb.16xlarge" || "c8gb.24xlarge" || "c8gb.2xlarge" || "c8gb.4xlarge" || "c8gb.8xlarge" || "c8gb.large" || "c8gb.medium" || "c8gb.metal-24xl" || "c8gb.xlarge" || "c8gb.48xlarge" || "c8gb.metal-48xl" || "m8gb.12xlarge" || "m8gb.16xlarge" || "m8gb.24xlarge" || "m8gb.2xlarge" || "m8gb.4xlarge" || "m8gb.8xlarge" || "m8gb.large" || "m8gb.medium" || "m8gb.xlarge" || "m8gb.48xlarge" || "m8gb.metal-24xl" || "m8gb.metal-48xl" || "m8gn.12xlarge" || "m8gn.16xlarge" || "m8gn.24xlarge" || "m8gn.2xlarge" || "m8gn.48xlarge" || "m8gn.4xlarge" || "m8gn.8xlarge" || "m8gn.large" || "m8gn.medium" || "m8gn.xlarge" || "m8gn.metal-24xl" || "m8gn.metal-48xl" || "x8aedz.12xlarge" || "x8aedz.24xlarge" || "x8aedz.3xlarge" || "x8aedz.6xlarge" || "x8aedz.large" || "x8aedz.metal-12xl" || "x8aedz.metal-24xl" || "x8aedz.xlarge" || "m8azn.medium" || "m8azn.large" || "m8azn.xlarge" || "m8azn.3xlarge" || "m8azn.6xlarge" || "m8azn.12xlarge" || "m8azn.24xlarge" || "m8azn.metal-12xl" || "m8azn.metal-24xl" || "x8i.large" || "x8i.xlarge" || "x8i.2xlarge" || "x8i.4xlarge" || "x8i.8xlarge" || "x8i.12xlarge" || "x8i.16xlarge" || "x8i.24xlarge" || "x8i.32xlarge" || "x8i.48xlarge" || "x8i.64xlarge" || "x8i.96xlarge" || "x8i.metal-48xl" || "x8i.metal-96xl" || "mac-m4max.metal" || "g7e.2xlarge" || "g7e.4xlarge" || "g7e.8xlarge" || "g7e.12xlarge" || "g7e.24xlarge" || "g7e.48xlarge" || "r8id.large" || "r8id.xlarge" || "r8id.2xlarge" || "r8id.4xlarge" || "r8id.8xlarge" || "r8id.12xlarge" || "r8id.16xlarge" || "r8id.24xlarge" || "r8id.32xlarge" || "r8id.48xlarge" || "r8id.96xlarge" || "r8id.metal-48xl" || "r8id.metal-96xl" || "c8id.large" || "c8id.xlarge" || "c8id.2xlarge" || "c8id.4xlarge" || "c8id.8xlarge" || "c8id.12xlarge" || "c8id.16xlarge" || "c8id.24xlarge" || "c8id.32xlarge" || "c8id.48xlarge" || "c8id.96xlarge" || "c8id.metal-48xl" || "c8id.metal-96xl" || "m8id.large" || "m8id.xlarge" || "m8id.2xlarge" || "m8id.4xlarge" || "m8id.8xlarge" || "m8id.12xlarge" || "m8id.16xlarge" || "m8id.24xlarge" || "m8id.32xlarge" || "m8id.48xlarge" || "m8id.96xlarge" || "m8id.metal-48xl" || "m8id.metal-96xl" || "hpc8a.96xlarge" || "c8in.large" || "c8in.xlarge" || "c8in.2xlarge" || "c8in.4xlarge" || "c8in.8xlarge" || "c8in.12xlarge" || "c8in.16xlarge" || "c8in.24xlarge" || "c8in.32xlarge" || "c8in.48xlarge" || "c8in.96xlarge" || "c8in.metal-48xl" || "c8in.metal-96xl" || "c8ib.large" || "c8ib.xlarge" || "c8ib.2xlarge" || "c8ib.4xlarge" || "c8ib.8xlarge" || "c8ib.12xlarge" || "c8ib.16xlarge" || "c8ib.24xlarge" || "c8ib.32xlarge" || "c8ib.48xlarge" || "c8ib.96xlarge" || "c8ib.metal-48xl" || "c8ib.metal-96xl" || "r8in.large" || "r8in.xlarge" || "r8in.2xlarge" || "r8in.4xlarge" || "r8in.8xlarge" || "r8in.12xlarge" || "r8in.16xlarge" || "r8in.24xlarge" || "r8in.32xlarge" || "r8in.48xlarge" || "r8in.96xlarge" || "r8ib.large" || "r8ib.xlarge" || "r8ib.2xlarge" || "r8ib.4xlarge" || "r8ib.8xlarge" || "r8ib.12xlarge" || "r8ib.16xlarge" || "r8ib.24xlarge" || "r8ib.32xlarge" || "r8ib.48xlarge" || "r8ib.96xlarge" || "m8in.large" || "m8in.xlarge" || "m8in.2xlarge" || "m8in.4xlarge" || "m8in.8xlarge" || "m8in.12xlarge" || "m8in.16xlarge" || "m8in.24xlarge" || "m8in.32xlarge" || "m8in.48xlarge" || "m8in.96xlarge" || "m8ib.large" || "m8ib.xlarge" || "m8ib.2xlarge" || "m8ib.4xlarge" || "m8ib.8xlarge" || "m8ib.12xlarge" || "m8ib.16xlarge" || "m8ib.24xlarge" || "m8ib.32xlarge" || "m8ib.48xlarge" || "m8ib.96xlarge" || "m8ine.large" || "m8ine.xlarge" || "m8ine.2xlarge" || "m8ine.4xlarge" || "m8ine.8xlarge" || "m8ine.12xlarge" || "c8ine.large" || "c8ine.xlarge" || "c8ine.2xlarge" || "c8ine.4xlarge" || "c8ine.8xlarge" || "c8ine.12xlarge" || "m8idn.large" || "m8idn.xlarge" || "m8idn.2xlarge" || "m8idn.4xlarge" || "m8idn.8xlarge" || "m8idn.12xlarge" || "m8idn.16xlarge" || "m8idn.24xlarge" || "m8idn.32xlarge" || "m8idn.48xlarge" || "m8idn.96xlarge" || "r8idn.large" || "r8idn.xlarge" || "r8idn.2xlarge" || "r8idn.4xlarge" || "r8idn.8xlarge" || "r8idn.12xlarge" || "r8idn.16xlarge" || "r8idn.24xlarge" || "r8idn.32xlarge" || "r8idn.48xlarge" || "r8idn.96xlarge" || "m8idb.large" || "m8idb.xlarge" || "m8idb.2xlarge" || "m8idb.4xlarge" || "m8idb.8xlarge" || "m8idb.12xlarge" || "m8idb.16xlarge" || "m8idb.24xlarge" || "m8idb.32xlarge" || "m8idb.48xlarge" || "m8idb.96xlarge" || "r8idb.large" || "r8idb.xlarge" || "r8idb.2xlarge" || "r8idb.4xlarge" || "r8idb.8xlarge" || "r8idb.12xlarge" || "r8idb.16xlarge" || "r8idb.24xlarge" || "r8idb.32xlarge" || "r8idb.48xlarge" || "r8idb.96xlarge" || "mac-m3ultra.metal" || "m9g.large" || "m9g.xlarge" || "m9g.2xlarge" || "m9g.4xlarge" || "m9g.8xlarge" || "m9g.12xlarge" || "m9g.16xlarge" || "m9g.24xlarge" || "m9g.48xlarge" || "m9g.metal-24xl" || "m9g.metal-48xl" || "m9gd.large" || "m9gd.xlarge" || "m9gd.2xlarge" || "m9gd.4xlarge" || "m9gd.8xlarge" || "m9gd.12xlarge" || "m9gd.16xlarge" || "m9gd.24xlarge" || "m9gd.48xlarge" || "m9gd.metal-24xl" || "m9gd.metal-48xl" || "r8in.metal-48xl" || "r8in.metal-96xl" || "r8ib.metal-48xl" || "r8ib.metal-96xl" || "r8idn.metal-48xl" || "r8idn.metal-96xl" || "r8idb.metal-48xl" || "r8idb.metal-96xl" || "m8in.metal-48xl" || "m8in.metal-96xl" || "m8ib.metal-48xl" || "m8ib.metal-96xl" || "m8idn.metal-48xl" || "m8idn.metal-96xl" || "m8idb.metal-48xl" || "m8idb.metal-96xl" || "g7.2xlarge" || "g7.4xlarge" || "g7.8xlarge" || "g7.12xlarge" || "g7.24xlarge" || "g7.48xlarge" || "c9g.medium" || "c9g.large" || "c9g.xlarge" || "c9g.2xlarge" || "c9g.4xlarge" || "c9g.8xlarge" || "c9g.12xlarge" || "c9g.16xlarge" || "c9g.24xlarge" || "c9g.48xlarge" || "c9g.metal-48xl" || "c9gd.medium" || "c9gd.large" || "c9gd.xlarge" || "c9gd.2xlarge" || "c9gd.4xlarge" || "c9gd.8xlarge" || "c9gd.12xlarge" || "c9gd.16xlarge" || "c9gd.24xlarge" || "c9gd.48xlarge" || "c9gd.metal-48xl" || "r9g.medium" || "r9g.large" || "r9g.xlarge" || "r9g.2xlarge" || "r9g.4xlarge" || "r9g.8xlarge" || "r9g.12xlarge" || "r9g.16xlarge" || "r9g.24xlarge" || "r9g.48xlarge" || "r9g.metal-48xl" || "r9gd.medium" || "r9gd.large" || "r9gd.xlarge" || "r9gd.2xlarge" || "r9gd.4xlarge" || "r9gd.8xlarge" || "r9gd.12xlarge" || "r9gd.16xlarge" || "r9gd.24xlarge" || "r9gd.48xlarge" || "r9gd.metal-48xl" || "m9g.medium" || "t8i.nano" || "t8i.micro" || "t8i.small" || "t8i.medium" || "i8g.metal-48xl" || "r8gb.48xlarge" || "r8gb.metal-48xl" || "m9gd.medium" || "trn2u.48xlarge" || "t9g.nano" || "t9g.micro" || "t9g.small" || "t9g.medium" || "g7.metal" || "trn3.48xlarge" || "i9g.large" || "i9g.xlarge" || "i9g.2xlarge" || "i9g.4xlarge" || "i9g.8xlarge" || "i9g.12xlarge" || "i9g.16xlarge" || "i9g.24xlarge" || "i9g.48xlarge" || "i9g.metal-48xl" || "i9ge.large" || "i9ge.xlarge" || "i9ge.2xlarge" || "i9ge.3xlarge" || "i9ge.6xlarge" || "i9ge.12xlarge" || "i9ge.18xlarge" || "i9ge.24xlarge" || "i9ge.48xlarge" || "i9ge.metal-48xl" || "x9g.medium" || "x9g.large" || "x9g.xlarge" || "x9g.2xlarge" || "x9g.4xlarge" || "x9g.12xlarge" || "x9g.24xlarge" || "x9g.48xlarge" || "x9g.metal-48xl" || "x9gd.medium" || "x9gd.large" || "x9gd.xlarge" || "x9gd.2xlarge" || "x9gd.4xlarge" || "x9gd.12xlarge" || "x9gd.24xlarge" || "x9gd.48xlarge" || "x9gd.metal-48xl" || "p7-verarubin.88xlarge" || "p7-rubin.48xlarge",
 *   Ipv6AddressCount: Number("int"),
 *   Ipv6Addresses: [ // InstanceIpv6AddressList
 *     { // InstanceIpv6Address
 *       Ipv6Address: "STRING_VALUE",
 *       IsPrimaryIpv6: true || false,
 *     },
 *   ],
 *   KernelId: "STRING_VALUE",
 *   KeyName: "STRING_VALUE",
 *   MaxCount: Number("int"), // required
 *   MinCount: Number("int"), // required
 *   Monitoring: { // RunInstancesMonitoringEnabled
 *     MetricCategoryIds: [ // MetricCategoryIdList
 *       "STRING_VALUE",
 *     ],
 *     Enabled: true || false, // required
 *   },
 *   Placement: { // Placement
 *     AvailabilityZoneId: "STRING_VALUE",
 *     Affinity: "STRING_VALUE",
 *     GroupName: "STRING_VALUE",
 *     PartitionNumber: Number("int"),
 *     HostId: "STRING_VALUE",
 *     Tenancy: "default" || "dedicated" || "host",
 *     SpreadDomain: "STRING_VALUE",
 *     HostResourceGroupArn: "STRING_VALUE",
 *     GroupId: "STRING_VALUE",
 *     AvailabilityZone: "STRING_VALUE",
 *   },
 *   RamdiskId: "STRING_VALUE",
 *   SecurityGroupIds: [ // SecurityGroupIdStringList
 *     "STRING_VALUE",
 *   ],
 *   SecurityGroups: [ // SecurityGroupStringList
 *     "STRING_VALUE",
 *   ],
 *   SubnetId: "STRING_VALUE",
 *   UserData: "STRING_VALUE",
 *   ElasticGpuSpecification: [ // ElasticGpuSpecifications
 *     { // ElasticGpuSpecification
 *       Type: "STRING_VALUE", // required
 *     },
 *   ],
 *   ElasticInferenceAccelerators: [ // ElasticInferenceAccelerators
 *     { // ElasticInferenceAccelerator
 *       Type: "STRING_VALUE", // required
 *       Count: Number("int"),
 *     },
 *   ],
 *   TagSpecifications: [ // TagSpecificationList
 *     { // TagSpecification
 *       ResourceType: "capacity-reservation" || "client-vpn-endpoint" || "customer-gateway" || "carrier-gateway" || "coip-pool" || "declarative-policies-report" || "dedicated-host" || "dhcp-options" || "egress-only-internet-gateway" || "elastic-ip" || "elastic-gpu" || "export-image-task" || "export-instance-task" || "fca-policy" || "fleet" || "fpga-image" || "host-reservation" || "image" || "image-usage-report" || "import-image-task" || "import-snapshot-task" || "instance" || "instance-event-window" || "internet-gateway" || "ipam" || "ipam-pool" || "ipam-scope" || "ipv4pool-ec2" || "ipv6pool-ec2" || "key-pair" || "launch-template" || "local-gateway" || "local-gateway-route-table" || "local-gateway-virtual-interface" || "local-gateway-virtual-interface-group" || "local-gateway-route-table-vpc-association" || "local-gateway-route-table-virtual-interface-group-association" || "natgateway" || "network-acl" || "network-interface" || "network-insights-analysis" || "network-insights-path" || "network-insights-access-scope" || "network-insights-access-scope-analysis" || "outpost-lag" || "placement-group" || "prefix-list" || "replace-root-volume-task" || "reserved-instances" || "route-table" || "security-group" || "security-group-rule" || "service-link-virtual-interface" || "snapshot" || "spot-fleet-request" || "spot-instances-request" || "subnet" || "subnet-cidr-reservation" || "traffic-mirror-filter" || "traffic-mirror-session" || "traffic-mirror-target" || "transit-gateway" || "transit-gateway-attachment" || "transit-gateway-connect-peer" || "transit-gateway-multicast-domain" || "transit-gateway-policy-table" || "transit-gateway-metering-policy" || "transit-gateway-route-table" || "transit-gateway-route-table-announcement" || "volume" || "vpc" || "vpc-endpoint" || "vpc-endpoint-connection" || "vpc-endpoint-service" || "vpc-endpoint-service-permission" || "vpc-peering-connection" || "vpn-connection" || "vpn-gateway" || "vpc-flow-log" || "capacity-reservation-fleet" || "traffic-mirror-filter-rule" || "vpc-endpoint-connection-device-type" || "verified-access-instance" || "verified-access-group" || "verified-access-endpoint" || "verified-access-policy" || "verified-access-trust-provider" || "vpn-connection-device-type" || "vpc-block-public-access-exclusion" || "vpc-encryption-control" || "route-server" || "route-server-endpoint" || "route-server-peer" || "ipam-resource-discovery" || "ipam-resource-discovery-association" || "instance-connect-endpoint" || "verified-access-endpoint-target" || "ipam-external-resource-verification-token" || "capacity-block" || "mac-modification-task" || "ipam-prefix-list-resolver" || "ipam-policy" || "ipam-prefix-list-resolver-target" || "ipam-internet-registry-association" || "secondary-interface" || "secondary-network" || "secondary-subnet" || "capacity-manager-data-export" || "vpn-concentrator" || "ipam-pool-allocation" || "capacity-reservation-cancellation-quote" || "application-status-check" || "capacity-reservation-modification-quote" || "secondary-network-acl" || "secondary-network-acl-association" || "metric-category" || "virtual-edge-network-gateway" || "virtual-edge-network-gateway-route-table" || "virtual-edge-network-gateway-route-table-association" || "virtual-edge-network-route-server-peer",
 *       Tags: [ // TagList
 *         { // Tag
 *           Key: "STRING_VALUE",
 *           Value: "STRING_VALUE",
 *         },
 *       ],
 *     },
 *   ],
 *   LaunchTemplate: { // LaunchTemplateSpecification
 *     LaunchTemplateId: "STRING_VALUE",
 *     LaunchTemplateName: "STRING_VALUE",
 *     Version: "STRING_VALUE",
 *   },
 *   InstanceMarketOptions: { // InstanceMarketOptionsRequest
 *     MarketType: "spot" || "capacity-block" || "interruptible-capacity-reservation" || "on-demand",
 *     SpotOptions: { // SpotMarketOptions
 *       MaxPrice: "STRING_VALUE",
 *       SpotInstanceType: "one-time" || "persistent",
 *       BlockDurationMinutes: Number("int"),
 *       ValidUntil: new Date("TIMESTAMP"),
 *       InstanceInterruptionBehavior: "hibernate" || "stop" || "terminate",
 *     },
 *   },
 *   CreditSpecification: { // CreditSpecificationRequest
 *     CpuCredits: "STRING_VALUE", // required
 *   },
 *   CpuOptions: { // CpuOptionsRequest
 *     CoreCount: Number("int"),
 *     ThreadsPerCore: Number("int"),
 *     AmdSevSnp: "enabled" || "disabled",
 *     NestedVirtualization: "enabled" || "disabled",
 *   },
 *   CapacityReservationSpecification: { // CapacityReservationSpecification
 *     CapacityReservationPreference: "capacity-reservations-only" || "open" || "none",
 *     CapacityReservationTarget: { // CapacityReservationTarget
 *       CapacityReservationId: "STRING_VALUE",
 *       CapacityReservationResourceGroupArn: "STRING_VALUE",
 *     },
 *   },
 *   HibernationOptions: { // HibernationOptionsRequest
 *     Configured: true || false,
 *   },
 *   LicenseSpecifications: [ // LicenseSpecificationListRequest
 *     { // LicenseConfigurationRequest
 *       LicenseConfigurationArn: "STRING_VALUE",
 *     },
 *   ],
 *   MetadataOptions: { // InstanceMetadataOptionsRequest
 *     HttpTokens: "optional" || "required",
 *     HttpPutResponseHopLimit: Number("int"),
 *     HttpEndpoint: "disabled" || "enabled",
 *     HttpProtocolIpv6: "disabled" || "enabled",
 *     InstanceMetadataTags: "disabled" || "enabled",
 *   },
 *   EnclaveOptions: { // EnclaveOptionsRequest
 *     Enabled: true || false,
 *   },
 *   PrivateDnsNameOptions: { // PrivateDnsNameOptionsRequest
 *     HostnameType: "ip-name" || "resource-name",
 *     EnableResourceNameDnsARecord: true || false,
 *     EnableResourceNameDnsAAAARecord: true || false,
 *   },
 *   MaintenanceOptions: { // InstanceMaintenanceOptionsRequest
 *     AutoRecovery: "disabled" || "default",
 *   },
 *   DisableApiStop: true || false,
 *   EnablePrimaryIpv6: true || false,
 *   NetworkPerformanceOptions: { // InstanceNetworkPerformanceOptionsRequest
 *     BandwidthWeighting: "default" || "vpc-1" || "ebs-1",
 *   },
 *   Operator: { // OperatorRequest
 *     Principal: "STRING_VALUE",
 *   },
 *   SecondaryInterfaces: [ // InstanceSecondaryInterfaceSpecificationListRequest
 *     { // InstanceSecondaryInterfaceSpecificationRequest
 *       DeleteOnTermination: true || false,
 *       DeviceIndex: Number("int"),
 *       PrivateIpAddresses: [ // InstanceSecondaryInterfacePrivateIpAddressListRequest
 *         { // InstanceSecondaryInterfacePrivateIpAddressRequest
 *           PrivateIpAddress: "STRING_VALUE", // required
 *         },
 *       ],
 *       PrivateIpAddressCount: Number("int"),
 *       Ipv6Addresses: [ // InstanceSecondaryInterfaceIpv6AddressListRequest
 *         { // InstanceSecondaryInterfaceIpv6AddressRequest
 *           Ipv6Address: "STRING_VALUE",
 *         },
 *       ],
 *       Ipv6AddressCount: Number("int"),
 *       SecondarySubnetId: "STRING_VALUE",
 *       InterfaceType: "secondary",
 *       NetworkCardIndex: Number("int"),
 *       EnaQueueCount: Number("int"),
 *       VlanMode: "access",
 *     },
 *   ],
 *   DryRun: true || false,
 *   DisableApiTermination: true || false,
 *   InstanceInitiatedShutdownBehavior: "stop" || "terminate",
 *   PrivateIpAddress: "STRING_VALUE",
 *   ClientToken: "STRING_VALUE",
 *   AdditionalInfo: "STRING_VALUE",
 *   NetworkInterfaces: [ // InstanceNetworkInterfaceSpecificationList
 *     { // InstanceNetworkInterfaceSpecification
 *       AssociatePublicIpAddress: true || false,
 *       DeleteOnTermination: true || false,
 *       Description: "STRING_VALUE",
 *       DeviceIndex: Number("int"),
 *       Groups: [
 *         "STRING_VALUE",
 *       ],
 *       Ipv6AddressCount: Number("int"),
 *       Ipv6Addresses: [
 *         {
 *           Ipv6Address: "STRING_VALUE",
 *           IsPrimaryIpv6: true || false,
 *         },
 *       ],
 *       NetworkInterfaceId: "STRING_VALUE",
 *       PrivateIpAddress: "STRING_VALUE",
 *       PrivateIpAddresses: [ // PrivateIpAddressSpecificationList
 *         { // PrivateIpAddressSpecification
 *           Primary: true || false,
 *           PrivateIpAddress: "STRING_VALUE",
 *         },
 *       ],
 *       SecondaryPrivateIpAddressCount: Number("int"),
 *       SubnetId: "STRING_VALUE",
 *       AssociateCarrierIpAddress: true || false,
 *       InterfaceType: "STRING_VALUE",
 *       NetworkCardIndex: Number("int"),
 *       Ipv4Prefixes: [ // Ipv4PrefixList
 *         { // Ipv4PrefixSpecificationRequest
 *           Ipv4Prefix: "STRING_VALUE",
 *         },
 *       ],
 *       Ipv4PrefixCount: Number("int"),
 *       Ipv6Prefixes: [ // Ipv6PrefixList
 *         { // Ipv6PrefixSpecificationRequest
 *           Ipv6Prefix: "STRING_VALUE",
 *         },
 *       ],
 *       Ipv6PrefixCount: Number("int"),
 *       PrimaryIpv6: true || false,
 *       EnaSrdSpecification: { // EnaSrdSpecificationRequest
 *         EnaSrdEnabled: true || false,
 *         EnaSrdUdpSpecification: { // EnaSrdUdpSpecificationRequest
 *           EnaSrdUdpEnabled: true || false,
 *         },
 *       },
 *       ConnectionTrackingSpecification: { // ConnectionTrackingSpecificationRequest
 *         TcpEstablishedTimeout: Number("int"),
 *         UdpStreamTimeout: Number("int"),
 *         UdpTimeout: Number("int"),
 *       },
 *       EnaQueueCount: Number("int"),
 *     },
 *   ],
 *   IamInstanceProfile: { // IamInstanceProfileSpecification
 *     Arn: "STRING_VALUE",
 *     Name: "STRING_VALUE",
 *   },
 *   EbsOptimized: true || false,
 * };
 * const command = new RunInstancesCommand(input);
 * const response = await client.send(command);
 * // { // Reservation
 * //   ReservationId: "STRING_VALUE",
 * //   OwnerId: "STRING_VALUE",
 * //   RequesterId: "STRING_VALUE",
 * //   Groups: [ // GroupIdentifierList
 * //     { // GroupIdentifier
 * //       GroupId: "STRING_VALUE",
 * //       GroupName: "STRING_VALUE",
 * //     },
 * //   ],
 * //   Instances: [ // InstanceList
 * //     { // Instance
 * //       Architecture: "i386" || "x86_64" || "arm64" || "x86_64_mac" || "arm64_mac",
 * //       BlockDeviceMappings: [ // InstanceBlockDeviceMappingList
 * //         { // InstanceBlockDeviceMapping
 * //           DeviceName: "STRING_VALUE",
 * //           Ebs: { // EbsInstanceBlockDevice
 * //             AttachTime: new Date("TIMESTAMP"),
 * //             DeleteOnTermination: true || false,
 * //             Status: "attaching" || "attached" || "detaching" || "detached",
 * //             VolumeId: "STRING_VALUE",
 * //             AssociatedResource: "STRING_VALUE",
 * //             VolumeOwnerId: "STRING_VALUE",
 * //             Operator: { // OperatorResponse
 * //               Managed: true || false,
 * //               Principal: "STRING_VALUE",
 * //               HiddenByDefault: true || false,
 * //             },
 * //             EbsCardIndex: Number("int"),
 * //             MultiAvailabilityZoneConfiguration: { // MultiAvailabilityZoneVolumeConfiguration
 * //               ConfigurationType: "multi-az-1",
 * //               StandbyAvailabilityZones: [ // StandbyVolumeAvailabilityZoneList
 * //                 { // StandbyVolumeAvailabilityZone
 * //                   AvailabilityZone: "STRING_VALUE",
 * //                   AvailabilityZoneId: "STRING_VALUE",
 * //                 },
 * //               ],
 * //             },
 * //             TrimState: "enabled" || "disabled",
 * //           },
 * //         },
 * //       ],
 * //       ClientToken: "STRING_VALUE",
 * //       EbsOptimized: true || false,
 * //       EnaSupport: true || false,
 * //       Hypervisor: "ovm" || "xen",
 * //       IamInstanceProfile: { // IamInstanceProfile
 * //         Arn: "STRING_VALUE",
 * //         Id: "STRING_VALUE",
 * //       },
 * //       InstanceLifecycle: "spot" || "scheduled" || "capacity-block" || "interruptible-capacity-reservation",
 * //       ElasticGpuAssociations: [ // ElasticGpuAssociationList
 * //         { // ElasticGpuAssociation
 * //           ElasticGpuId: "STRING_VALUE",
 * //           ElasticGpuAssociationId: "STRING_VALUE",
 * //           ElasticGpuAssociationState: "STRING_VALUE",
 * //           ElasticGpuAssociationTime: "STRING_VALUE",
 * //         },
 * //       ],
 * //       ElasticInferenceAcceleratorAssociations: [ // ElasticInferenceAcceleratorAssociationList
 * //         { // ElasticInferenceAcceleratorAssociation
 * //           ElasticInferenceAcceleratorArn: "STRING_VALUE",
 * //           ElasticInferenceAcceleratorAssociationId: "STRING_VALUE",
 * //           ElasticInferenceAcceleratorAssociationState: "STRING_VALUE",
 * //           ElasticInferenceAcceleratorAssociationTime: new Date("TIMESTAMP"),
 * //         },
 * //       ],
 * //       NetworkInterfaces: [ // InstanceNetworkInterfaceList
 * //         { // InstanceNetworkInterface
 * //           Association: { // InstanceNetworkInterfaceAssociation
 * //             CarrierIp: "STRING_VALUE",
 * //             CustomerOwnedIp: "STRING_VALUE",
 * //             IpOwnerId: "STRING_VALUE",
 * //             PublicDnsName: "STRING_VALUE",
 * //             PublicIp: "STRING_VALUE",
 * //           },
 * //           Attachment: { // InstanceNetworkInterfaceAttachment
 * //             AttachTime: new Date("TIMESTAMP"),
 * //             AttachmentId: "STRING_VALUE",
 * //             DeleteOnTermination: true || false,
 * //             DeviceIndex: Number("int"),
 * //             Status: "attaching" || "attached" || "detaching" || "detached",
 * //             NetworkCardIndex: Number("int"),
 * //             EnaSrdSpecification: { // InstanceAttachmentEnaSrdSpecification
 * //               EnaSrdEnabled: true || false,
 * //               EnaSrdUdpSpecification: { // InstanceAttachmentEnaSrdUdpSpecification
 * //                 EnaSrdUdpEnabled: true || false,
 * //               },
 * //             },
 * //             EnaQueueCount: Number("int"),
 * //           },
 * //           Description: "STRING_VALUE",
 * //           Groups: [
 * //             {
 * //               GroupId: "STRING_VALUE",
 * //               GroupName: "STRING_VALUE",
 * //             },
 * //           ],
 * //           Ipv6Addresses: [ // InstanceIpv6AddressList
 * //             { // InstanceIpv6Address
 * //               Ipv6Address: "STRING_VALUE",
 * //               IsPrimaryIpv6: true || false,
 * //             },
 * //           ],
 * //           MacAddress: "STRING_VALUE",
 * //           NetworkInterfaceId: "STRING_VALUE",
 * //           OwnerId: "STRING_VALUE",
 * //           PrivateDnsName: "STRING_VALUE",
 * //           PrivateIpAddress: "STRING_VALUE",
 * //           PrivateIpAddresses: [ // InstancePrivateIpAddressList
 * //             { // InstancePrivateIpAddress
 * //               Association: {
 * //                 CarrierIp: "STRING_VALUE",
 * //                 CustomerOwnedIp: "STRING_VALUE",
 * //                 IpOwnerId: "STRING_VALUE",
 * //                 PublicDnsName: "STRING_VALUE",
 * //                 PublicIp: "STRING_VALUE",
 * //               },
 * //               Primary: true || false,
 * //               PrivateDnsName: "STRING_VALUE",
 * //               PrivateIpAddress: "STRING_VALUE",
 * //             },
 * //           ],
 * //           SourceDestCheck: true || false,
 * //           Status: "available" || "associated" || "attaching" || "in-use" || "detaching",
 * //           SubnetId: "STRING_VALUE",
 * //           VpcId: "STRING_VALUE",
 * //           InterfaceType: "STRING_VALUE",
 * //           Ipv4Prefixes: [ // InstanceIpv4PrefixList
 * //             { // InstanceIpv4Prefix
 * //               Ipv4Prefix: "STRING_VALUE",
 * //             },
 * //           ],
 * //           Ipv6Prefixes: [ // InstanceIpv6PrefixList
 * //             { // InstanceIpv6Prefix
 * //               Ipv6Prefix: "STRING_VALUE",
 * //             },
 * //           ],
 * //           ConnectionTrackingConfiguration: { // ConnectionTrackingSpecificationResponse
 * //             TcpEstablishedTimeout: Number("int"),
 * //             UdpStreamTimeout: Number("int"),
 * //             UdpTimeout: Number("int"),
 * //           },
 * //           Operator: {
 * //             Managed: true || false,
 * //             Principal: "STRING_VALUE",
 * //             HiddenByDefault: true || false,
 * //           },
 * //         },
 * //       ],
 * //       OutpostArn: "STRING_VALUE",
 * //       RootDeviceName: "STRING_VALUE",
 * //       RootDeviceType: "ebs" || "instance-store",
 * //       SecurityGroups: "<GroupIdentifierList>",
 * //       SourceDestCheck: true || false,
 * //       SpotInstanceRequestId: "STRING_VALUE",
 * //       SriovNetSupport: "STRING_VALUE",
 * //       StateReason: { // StateReason
 * //         Code: "STRING_VALUE",
 * //         Message: "STRING_VALUE",
 * //       },
 * //       Tags: [ // TagList
 * //         { // Tag
 * //           Key: "STRING_VALUE",
 * //           Value: "STRING_VALUE",
 * //         },
 * //       ],
 * //       VirtualizationType: "hvm" || "paravirtual",
 * //       CpuOptions: { // CpuOptions
 * //         CoreCount: Number("int"),
 * //         ThreadsPerCore: Number("int"),
 * //         AmdSevSnp: "enabled" || "disabled",
 * //         NestedVirtualization: "enabled" || "disabled",
 * //       },
 * //       CapacityBlockId: "STRING_VALUE",
 * //       CapacityReservationId: "STRING_VALUE",
 * //       CapacityReservationSpecification: { // CapacityReservationSpecificationResponse
 * //         CapacityReservationPreference: "capacity-reservations-only" || "open" || "none",
 * //         CapacityReservationTarget: { // CapacityReservationTargetResponse
 * //           CapacityReservationId: "STRING_VALUE",
 * //           CapacityReservationResourceGroupArn: "STRING_VALUE",
 * //         },
 * //       },
 * //       HibernationOptions: { // HibernationOptions
 * //         Configured: true || false,
 * //       },
 * //       Licenses: [ // LicenseList
 * //         { // LicenseConfiguration
 * //           LicenseConfigurationArn: "STRING_VALUE",
 * //         },
 * //       ],
 * //       MetadataOptions: { // InstanceMetadataOptionsResponse
 * //         State: "pending" || "applied",
 * //         HttpTokens: "optional" || "required",
 * //         HttpPutResponseHopLimit: Number("int"),
 * //         HttpEndpoint: "disabled" || "enabled",
 * //         HttpProtocolIpv6: "disabled" || "enabled",
 * //         InstanceMetadataTags: "disabled" || "enabled",
 * //       },
 * //       EnclaveOptions: { // EnclaveOptions
 * //         Enabled: true || false,
 * //       },
 * //       BootMode: "legacy-bios" || "uefi" || "uefi-preferred",
 * //       PlatformDetails: "STRING_VALUE",
 * //       UsageOperation: "STRING_VALUE",
 * //       UsageOperationUpdateTime: new Date("TIMESTAMP"),
 * //       PrivateDnsNameOptions: { // PrivateDnsNameOptionsResponse
 * //         HostnameType: "ip-name" || "resource-name",
 * //         EnableResourceNameDnsARecord: true || false,
 * //         EnableResourceNameDnsAAAARecord: true || false,
 * //       },
 * //       Ipv6Address: "STRING_VALUE",
 * //       TpmSupport: "STRING_VALUE",
 * //       MaintenanceOptions: { // InstanceMaintenanceOptions
 * //         AutoRecovery: "disabled" || "default",
 * //         RebootMigration: "disabled" || "default",
 * //       },
 * //       CurrentInstanceBootMode: "legacy-bios" || "uefi",
 * //       NetworkPerformanceOptions: { // InstanceNetworkPerformanceOptions
 * //         BandwidthWeighting: "default" || "vpc-1" || "ebs-1",
 * //       },
 * //       Operator: "<OperatorResponse>",
 * //       SecondaryInterfaces: [ // InstanceSecondaryInterfaceList
 * //         { // InstanceSecondaryInterface
 * //           Attachment: { // InstanceSecondaryInterfaceAttachment
 * //             AttachTime: new Date("TIMESTAMP"),
 * //             AttachmentId: "STRING_VALUE",
 * //             DeleteOnTermination: true || false,
 * //             DeviceIndex: Number("int"),
 * //             Status: "attaching" || "attached" || "detaching" || "detached",
 * //             NetworkCardIndex: Number("int"),
 * //             EnaQueueCount: Number("int"),
 * //           },
 * //           MacAddress: "STRING_VALUE",
 * //           SecondaryInterfaceId: "STRING_VALUE",
 * //           OwnerId: "STRING_VALUE",
 * //           PrivateIpAddresses: [ // InstanceSecondaryInterfacePrivateIpAddressList
 * //             { // InstanceSecondaryInterfacePrivateIpAddress
 * //               PrivateIpAddress: "STRING_VALUE",
 * //             },
 * //           ],
 * //           SourceDestCheck: true || false,
 * //           Status: "available" || "in-use",
 * //           SecondarySubnetId: "STRING_VALUE",
 * //           SecondaryNetworkId: "STRING_VALUE",
 * //           InterfaceType: "secondary",
 * //           Ipv6Addresses: [ // InstanceSecondaryInterfaceIpv6AddressList
 * //             { // InstanceSecondaryInterfaceIpv6Address
 * //               Ipv6Address: "STRING_VALUE",
 * //             },
 * //           ],
 * //           VlanMode: "access",
 * //         },
 * //       ],
 * //       InstanceId: "STRING_VALUE",
 * //       ImageId: "STRING_VALUE",
 * //       State: { // InstanceState
 * //         Code: Number("int"),
 * //         Name: "pending" || "running" || "shutting-down" || "terminated" || "stopping" || "stopped",
 * //       },
 * //       PrivateDnsName: "STRING_VALUE",
 * //       PublicDnsName: "STRING_VALUE",
 * //       StateTransitionReason: "STRING_VALUE",
 * //       KeyName: "STRING_VALUE",
 * //       AmiLaunchIndex: Number("int"),
 * //       ProductCodes: [ // ProductCodeList
 * //         { // ProductCode
 * //           ProductCodeId: "STRING_VALUE",
 * //           ProductCodeType: "devpay" || "marketplace",
 * //         },
 * //       ],
 * //       InstanceType: "a1.medium" || "a1.large" || "a1.xlarge" || "a1.2xlarge" || "a1.4xlarge" || "a1.metal" || "c1.medium" || "c1.xlarge" || "c3.large" || "c3.xlarge" || "c3.2xlarge" || "c3.4xlarge" || "c3.8xlarge" || "c4.large" || "c4.xlarge" || "c4.2xlarge" || "c4.4xlarge" || "c4.8xlarge" || "c5.large" || "c5.xlarge" || "c5.2xlarge" || "c5.4xlarge" || "c5.9xlarge" || "c5.12xlarge" || "c5.18xlarge" || "c5.24xlarge" || "c5.metal" || "c5a.large" || "c5a.xlarge" || "c5a.2xlarge" || "c5a.4xlarge" || "c5a.8xlarge" || "c5a.12xlarge" || "c5a.16xlarge" || "c5a.24xlarge" || "c5ad.large" || "c5ad.xlarge" || "c5ad.2xlarge" || "c5ad.4xlarge" || "c5ad.8xlarge" || "c5ad.12xlarge" || "c5ad.16xlarge" || "c5ad.24xlarge" || "c5d.large" || "c5d.xlarge" || "c5d.2xlarge" || "c5d.4xlarge" || "c5d.9xlarge" || "c5d.12xlarge" || "c5d.18xlarge" || "c5d.24xlarge" || "c5d.metal" || "c5n.large" || "c5n.xlarge" || "c5n.2xlarge" || "c5n.4xlarge" || "c5n.9xlarge" || "c5n.18xlarge" || "c5n.metal" || "c6g.medium" || "c6g.large" || "c6g.xlarge" || "c6g.2xlarge" || "c6g.4xlarge" || "c6g.8xlarge" || "c6g.12xlarge" || "c6g.16xlarge" || "c6g.metal" || "c6gd.medium" || "c6gd.large" || "c6gd.xlarge" || "c6gd.2xlarge" || "c6gd.4xlarge" || "c6gd.8xlarge" || "c6gd.12xlarge" || "c6gd.16xlarge" || "c6gd.metal" || "c6gn.medium" || "c6gn.large" || "c6gn.xlarge" || "c6gn.2xlarge" || "c6gn.4xlarge" || "c6gn.8xlarge" || "c6gn.12xlarge" || "c6gn.16xlarge" || "c6i.large" || "c6i.xlarge" || "c6i.2xlarge" || "c6i.4xlarge" || "c6i.8xlarge" || "c6i.12xlarge" || "c6i.16xlarge" || "c6i.24xlarge" || "c6i.32xlarge" || "c6i.metal" || "cc1.4xlarge" || "cc2.8xlarge" || "cg1.4xlarge" || "cr1.8xlarge" || "d2.xlarge" || "d2.2xlarge" || "d2.4xlarge" || "d2.8xlarge" || "d3.xlarge" || "d3.2xlarge" || "d3.4xlarge" || "d3.8xlarge" || "d3en.xlarge" || "d3en.2xlarge" || "d3en.4xlarge" || "d3en.6xlarge" || "d3en.8xlarge" || "d3en.12xlarge" || "dl1.24xlarge" || "f1.2xlarge" || "f1.4xlarge" || "f1.16xlarge" || "g2.2xlarge" || "g2.8xlarge" || "g3.4xlarge" || "g3.8xlarge" || "g3.16xlarge" || "g3s.xlarge" || "g4ad.xlarge" || "g4ad.2xlarge" || "g4ad.4xlarge" || "g4ad.8xlarge" || "g4ad.16xlarge" || "g4dn.xlarge" || "g4dn.2xlarge" || "g4dn.4xlarge" || "g4dn.8xlarge" || "g4dn.12xlarge" || "g4dn.16xlarge" || "g4dn.metal" || "g5.xlarge" || "g5.2xlarge" || "g5.4xlarge" || "g5.8xlarge" || "g5.12xlarge" || "g5.16xlarge" || "g5.24xlarge" || "g5.48xlarge" || "g5g.xlarge" || "g5g.2xlarge" || "g5g.4xlarge" || "g5g.8xlarge" || "g5g.16xlarge" || "g5g.metal" || "hi1.4xlarge" || "hpc6a.48xlarge" || "hs1.8xlarge" || "h1.2xlarge" || "h1.4xlarge" || "h1.8xlarge" || "h1.16xlarge" || "i2.xlarge" || "i2.2xlarge" || "i2.4xlarge" || "i2.8xlarge" || "i3.large" || "i3.xlarge" || "i3.2xlarge" || "i3.4xlarge" || "i3.8xlarge" || "i3.16xlarge" || "i3.metal" || "i3en.large" || "i3en.xlarge" || "i3en.2xlarge" || "i3en.3xlarge" || "i3en.6xlarge" || "i3en.12xlarge" || "i3en.24xlarge" || "i3en.metal" || "im4gn.large" || "im4gn.xlarge" || "im4gn.2xlarge" || "im4gn.4xlarge" || "im4gn.8xlarge" || "im4gn.16xlarge" || "inf1.xlarge" || "inf1.2xlarge" || "inf1.6xlarge" || "inf1.24xlarge" || "is4gen.medium" || "is4gen.large" || "is4gen.xlarge" || "is4gen.2xlarge" || "is4gen.4xlarge" || "is4gen.8xlarge" || "m1.small" || "m1.medium" || "m1.large" || "m1.xlarge" || "m2.xlarge" || "m2.2xlarge" || "m2.4xlarge" || "m3.medium" || "m3.large" || "m3.xlarge" || "m3.2xlarge" || "m4.large" || "m4.xlarge" || "m4.2xlarge" || "m4.4xlarge" || "m4.10xlarge" || "m4.16xlarge" || "m5.large" || "m5.xlarge" || "m5.2xlarge" || "m5.4xlarge" || "m5.8xlarge" || "m5.12xlarge" || "m5.16xlarge" || "m5.24xlarge" || "m5.metal" || "m5a.large" || "m5a.xlarge" || "m5a.2xlarge" || "m5a.4xlarge" || "m5a.8xlarge" || "m5a.12xlarge" || "m5a.16xlarge" || "m5a.24xlarge" || "m5ad.large" || "m5ad.xlarge" || "m5ad.2xlarge" || "m5ad.4xlarge" || "m5ad.8xlarge" || "m5ad.12xlarge" || "m5ad.16xlarge" || "m5ad.24xlarge" || "m5d.large" || "m5d.xlarge" || "m5d.2xlarge" || "m5d.4xlarge" || "m5d.8xlarge" || "m5d.12xlarge" || "m5d.16xlarge" || "m5d.24xlarge" || "m5d.metal" || "m5dn.large" || "m5dn.xlarge" || "m5dn.2xlarge" || "m5dn.4xlarge" || "m5dn.8xlarge" || "m5dn.12xlarge" || "m5dn.16xlarge" || "m5dn.24xlarge" || "m5dn.metal" || "m5n.large" || "m5n.xlarge" || "m5n.2xlarge" || "m5n.4xlarge" || "m5n.8xlarge" || "m5n.12xlarge" || "m5n.16xlarge" || "m5n.24xlarge" || "m5n.metal" || "m5zn.large" || "m5zn.xlarge" || "m5zn.2xlarge" || "m5zn.3xlarge" || "m5zn.6xlarge" || "m5zn.12xlarge" || "m5zn.metal" || "m6a.large" || "m6a.xlarge" || "m6a.2xlarge" || "m6a.4xlarge" || "m6a.8xlarge" || "m6a.12xlarge" || "m6a.16xlarge" || "m6a.24xlarge" || "m6a.32xlarge" || "m6a.48xlarge" || "m6g.metal" || "m6g.medium" || "m6g.large" || "m6g.xlarge" || "m6g.2xlarge" || "m6g.4xlarge" || "m6g.8xlarge" || "m6g.12xlarge" || "m6g.16xlarge" || "m6gd.metal" || "m6gd.medium" || "m6gd.large" || "m6gd.xlarge" || "m6gd.2xlarge" || "m6gd.4xlarge" || "m6gd.8xlarge" || "m6gd.12xlarge" || "m6gd.16xlarge" || "m6i.large" || "m6i.xlarge" || "m6i.2xlarge" || "m6i.4xlarge" || "m6i.8xlarge" || "m6i.12xlarge" || "m6i.16xlarge" || "m6i.24xlarge" || "m6i.32xlarge" || "m6i.metal" || "mac1.metal" || "p2.xlarge" || "p2.8xlarge" || "p2.16xlarge" || "p3.2xlarge" || "p3.8xlarge" || "p3.16xlarge" || "p3dn.24xlarge" || "p4d.24xlarge" || "r3.large" || "r3.xlarge" || "r3.2xlarge" || "r3.4xlarge" || "r3.8xlarge" || "r4.large" || "r4.xlarge" || "r4.2xlarge" || "r4.4xlarge" || "r4.8xlarge" || "r4.16xlarge" || "r5.large" || "r5.xlarge" || "r5.2xlarge" || "r5.4xlarge" || "r5.8xlarge" || "r5.12xlarge" || "r5.16xlarge" || "r5.24xlarge" || "r5.metal" || "r5a.large" || "r5a.xlarge" || "r5a.2xlarge" || "r5a.4xlarge" || "r5a.8xlarge" || "r5a.12xlarge" || "r5a.16xlarge" || "r5a.24xlarge" || "r5ad.large" || "r5ad.xlarge" || "r5ad.2xlarge" || "r5ad.4xlarge" || "r5ad.8xlarge" || "r5ad.12xlarge" || "r5ad.16xlarge" || "r5ad.24xlarge" || "r5b.large" || "r5b.xlarge" || "r5b.2xlarge" || "r5b.4xlarge" || "r5b.8xlarge" || "r5b.12xlarge" || "r5b.16xlarge" || "r5b.24xlarge" || "r5b.metal" || "r5d.large" || "r5d.xlarge" || "r5d.2xlarge" || "r5d.4xlarge" || "r5d.8xlarge" || "r5d.12xlarge" || "r5d.16xlarge" || "r5d.24xlarge" || "r5d.metal" || "r5dn.large" || "r5dn.xlarge" || "r5dn.2xlarge" || "r5dn.4xlarge" || "r5dn.8xlarge" || "r5dn.12xlarge" || "r5dn.16xlarge" || "r5dn.24xlarge" || "r5dn.metal" || "r5n.large" || "r5n.xlarge" || "r5n.2xlarge" || "r5n.4xlarge" || "r5n.8xlarge" || "r5n.12xlarge" || "r5n.16xlarge" || "r5n.24xlarge" || "r5n.metal" || "r6g.medium" || "r6g.large" || "r6g.xlarge" || "r6g.2xlarge" || "r6g.4xlarge" || "r6g.8xlarge" || "r6g.12xlarge" || "r6g.16xlarge" || "r6g.metal" || "r6gd.medium" || "r6gd.large" || "r6gd.xlarge" || "r6gd.2xlarge" || "r6gd.4xlarge" || "r6gd.8xlarge" || "r6gd.12xlarge" || "r6gd.16xlarge" || "r6gd.metal" || "r6i.large" || "r6i.xlarge" || "r6i.2xlarge" || "r6i.4xlarge" || "r6i.8xlarge" || "r6i.12xlarge" || "r6i.16xlarge" || "r6i.24xlarge" || "r6i.32xlarge" || "r6i.metal" || "t1.micro" || "t2.nano" || "t2.micro" || "t2.small" || "t2.medium" || "t2.large" || "t2.xlarge" || "t2.2xlarge" || "t3.nano" || "t3.micro" || "t3.small" || "t3.medium" || "t3.large" || "t3.xlarge" || "t3.2xlarge" || "t3a.nano" || "t3a.micro" || "t3a.small" || "t3a.medium" || "t3a.large" || "t3a.xlarge" || "t3a.2xlarge" || "t4g.nano" || "t4g.micro" || "t4g.small" || "t4g.medium" || "t4g.large" || "t4g.xlarge" || "t4g.2xlarge" || "u-6tb1.56xlarge" || "u-6tb1.112xlarge" || "u-9tb1.112xlarge" || "u-12tb1.112xlarge" || "u-6tb1.metal" || "u-9tb1.metal" || "u-12tb1.metal" || "u-18tb1.metal" || "u-24tb1.metal" || "vt1.3xlarge" || "vt1.6xlarge" || "vt1.24xlarge" || "x1.16xlarge" || "x1.32xlarge" || "x1e.xlarge" || "x1e.2xlarge" || "x1e.4xlarge" || "x1e.8xlarge" || "x1e.16xlarge" || "x1e.32xlarge" || "x2iezn.2xlarge" || "x2iezn.4xlarge" || "x2iezn.6xlarge" || "x2iezn.8xlarge" || "x2iezn.12xlarge" || "x2iezn.metal" || "x2gd.medium" || "x2gd.large" || "x2gd.xlarge" || "x2gd.2xlarge" || "x2gd.4xlarge" || "x2gd.8xlarge" || "x2gd.12xlarge" || "x2gd.16xlarge" || "x2gd.metal" || "z1d.large" || "z1d.xlarge" || "z1d.2xlarge" || "z1d.3xlarge" || "z1d.6xlarge" || "z1d.12xlarge" || "z1d.metal" || "x2idn.16xlarge" || "x2idn.24xlarge" || "x2idn.32xlarge" || "x2iedn.xlarge" || "x2iedn.2xlarge" || "x2iedn.4xlarge" || "x2iedn.8xlarge" || "x2iedn.16xlarge" || "x2iedn.24xlarge" || "x2iedn.32xlarge" || "c6a.large" || "c6a.xlarge" || "c6a.2xlarge" || "c6a.4xlarge" || "c6a.8xlarge" || "c6a.12xlarge" || "c6a.16xlarge" || "c6a.24xlarge" || "c6a.32xlarge" || "c6a.48xlarge" || "c6a.metal" || "m6a.metal" || "i4i.large" || "i4i.xlarge" || "i4i.2xlarge" || "i4i.4xlarge" || "i4i.8xlarge" || "i4i.16xlarge" || "i4i.32xlarge" || "i4i.metal" || "x2idn.metal" || "x2iedn.metal" || "c7g.medium" || "c7g.large" || "c7g.xlarge" || "c7g.2xlarge" || "c7g.4xlarge" || "c7g.8xlarge" || "c7g.12xlarge" || "c7g.16xlarge" || "mac2.metal" || "c6id.large" || "c6id.xlarge" || "c6id.2xlarge" || "c6id.4xlarge" || "c6id.8xlarge" || "c6id.12xlarge" || "c6id.16xlarge" || "c6id.24xlarge" || "c6id.32xlarge" || "c6id.metal" || "m6id.large" || "m6id.xlarge" || "m6id.2xlarge" || "m6id.4xlarge" || "m6id.8xlarge" || "m6id.12xlarge" || "m6id.16xlarge" || "m6id.24xlarge" || "m6id.32xlarge" || "m6id.metal" || "r6id.large" || "r6id.xlarge" || "r6id.2xlarge" || "r6id.4xlarge" || "r6id.8xlarge" || "r6id.12xlarge" || "r6id.16xlarge" || "r6id.24xlarge" || "r6id.32xlarge" || "r6id.metal" || "r6a.large" || "r6a.xlarge" || "r6a.2xlarge" || "r6a.4xlarge" || "r6a.8xlarge" || "r6a.12xlarge" || "r6a.16xlarge" || "r6a.24xlarge" || "r6a.32xlarge" || "r6a.48xlarge" || "r6a.metal" || "p4de.24xlarge" || "u-3tb1.56xlarge" || "u-18tb1.112xlarge" || "u-24tb1.112xlarge" || "trn1.2xlarge" || "trn1.32xlarge" || "hpc6id.32xlarge" || "c6in.large" || "c6in.xlarge" || "c6in.2xlarge" || "c6in.4xlarge" || "c6in.8xlarge" || "c6in.12xlarge" || "c6in.16xlarge" || "c6in.24xlarge" || "c6in.32xlarge" || "m6in.large" || "m6in.xlarge" || "m6in.2xlarge" || "m6in.4xlarge" || "m6in.8xlarge" || "m6in.12xlarge" || "m6in.16xlarge" || "m6in.24xlarge" || "m6in.32xlarge" || "m6idn.large" || "m6idn.xlarge" || "m6idn.2xlarge" || "m6idn.4xlarge" || "m6idn.8xlarge" || "m6idn.12xlarge" || "m6idn.16xlarge" || "m6idn.24xlarge" || "m6idn.32xlarge" || "r6in.large" || "r6in.xlarge" || "r6in.2xlarge" || "r6in.4xlarge" || "r6in.8xlarge" || "r6in.12xlarge" || "r6in.16xlarge" || "r6in.24xlarge" || "r6in.32xlarge" || "r6idn.large" || "r6idn.xlarge" || "r6idn.2xlarge" || "r6idn.4xlarge" || "r6idn.8xlarge" || "r6idn.12xlarge" || "r6idn.16xlarge" || "r6idn.24xlarge" || "r6idn.32xlarge" || "c7g.metal" || "m7g.medium" || "m7g.large" || "m7g.xlarge" || "m7g.2xlarge" || "m7g.4xlarge" || "m7g.8xlarge" || "m7g.12xlarge" || "m7g.16xlarge" || "m7g.metal" || "r7g.medium" || "r7g.large" || "r7g.xlarge" || "r7g.2xlarge" || "r7g.4xlarge" || "r7g.8xlarge" || "r7g.12xlarge" || "r7g.16xlarge" || "r7g.metal" || "c6in.metal" || "m6in.metal" || "m6idn.metal" || "r6in.metal" || "r6idn.metal" || "inf2.xlarge" || "inf2.8xlarge" || "inf2.24xlarge" || "inf2.48xlarge" || "trn1n.32xlarge" || "i4g.large" || "i4g.xlarge" || "i4g.2xlarge" || "i4g.4xlarge" || "i4g.8xlarge" || "i4g.16xlarge" || "hpc7g.4xlarge" || "hpc7g.8xlarge" || "hpc7g.16xlarge" || "c7gn.medium" || "c7gn.large" || "c7gn.xlarge" || "c7gn.2xlarge" || "c7gn.4xlarge" || "c7gn.8xlarge" || "c7gn.12xlarge" || "c7gn.16xlarge" || "p5.48xlarge" || "m7i.large" || "m7i.xlarge" || "m7i.2xlarge" || "m7i.4xlarge" || "m7i.8xlarge" || "m7i.12xlarge" || "m7i.16xlarge" || "m7i.24xlarge" || "m7i.48xlarge" || "m7i-flex.large" || "m7i-flex.xlarge" || "m7i-flex.2xlarge" || "m7i-flex.4xlarge" || "m7i-flex.8xlarge" || "m7a.medium" || "m7a.large" || "m7a.xlarge" || "m7a.2xlarge" || "m7a.4xlarge" || "m7a.8xlarge" || "m7a.12xlarge" || "m7a.16xlarge" || "m7a.24xlarge" || "m7a.32xlarge" || "m7a.48xlarge" || "m7a.metal-48xl" || "hpc7a.12xlarge" || "hpc7a.24xlarge" || "hpc7a.48xlarge" || "hpc7a.96xlarge" || "c7gd.medium" || "c7gd.large" || "c7gd.xlarge" || "c7gd.2xlarge" || "c7gd.4xlarge" || "c7gd.8xlarge" || "c7gd.12xlarge" || "c7gd.16xlarge" || "m7gd.medium" || "m7gd.large" || "m7gd.xlarge" || "m7gd.2xlarge" || "m7gd.4xlarge" || "m7gd.8xlarge" || "m7gd.12xlarge" || "m7gd.16xlarge" || "r7gd.medium" || "r7gd.large" || "r7gd.xlarge" || "r7gd.2xlarge" || "r7gd.4xlarge" || "r7gd.8xlarge" || "r7gd.12xlarge" || "r7gd.16xlarge" || "r7a.medium" || "r7a.large" || "r7a.xlarge" || "r7a.2xlarge" || "r7a.4xlarge" || "r7a.8xlarge" || "r7a.12xlarge" || "r7a.16xlarge" || "r7a.24xlarge" || "r7a.32xlarge" || "r7a.48xlarge" || "c7i.large" || "c7i.xlarge" || "c7i.2xlarge" || "c7i.4xlarge" || "c7i.8xlarge" || "c7i.12xlarge" || "c7i.16xlarge" || "c7i.24xlarge" || "c7i.48xlarge" || "mac2-m2pro.metal" || "r7iz.large" || "r7iz.xlarge" || "r7iz.2xlarge" || "r7iz.4xlarge" || "r7iz.8xlarge" || "r7iz.12xlarge" || "r7iz.16xlarge" || "r7iz.32xlarge" || "c7a.medium" || "c7a.large" || "c7a.xlarge" || "c7a.2xlarge" || "c7a.4xlarge" || "c7a.8xlarge" || "c7a.12xlarge" || "c7a.16xlarge" || "c7a.24xlarge" || "c7a.32xlarge" || "c7a.48xlarge" || "c7a.metal-48xl" || "r7a.metal-48xl" || "r7i.large" || "r7i.xlarge" || "r7i.2xlarge" || "r7i.4xlarge" || "r7i.8xlarge" || "r7i.12xlarge" || "r7i.16xlarge" || "r7i.24xlarge" || "r7i.48xlarge" || "dl2q.24xlarge" || "mac2-m2.metal" || "i4i.12xlarge" || "i4i.24xlarge" || "c7i.metal-24xl" || "c7i.metal-48xl" || "m7i.metal-24xl" || "m7i.metal-48xl" || "r7i.metal-24xl" || "r7i.metal-48xl" || "r7iz.metal-16xl" || "r7iz.metal-32xl" || "c7gd.metal" || "m7gd.metal" || "r7gd.metal" || "g6.xlarge" || "g6.2xlarge" || "g6.4xlarge" || "g6.8xlarge" || "g6.12xlarge" || "g6.16xlarge" || "g6.24xlarge" || "g6.48xlarge" || "gr6.4xlarge" || "gr6.8xlarge" || "c7i-flex.large" || "c7i-flex.xlarge" || "c7i-flex.2xlarge" || "c7i-flex.4xlarge" || "c7i-flex.8xlarge" || "u7i-12tb.224xlarge" || "u7in-16tb.224xlarge" || "u7in-24tb.224xlarge" || "u7in-32tb.224xlarge" || "u7ib-12tb.224xlarge" || "c7gn.metal" || "r8g.medium" || "r8g.large" || "r8g.xlarge" || "r8g.2xlarge" || "r8g.4xlarge" || "r8g.8xlarge" || "r8g.12xlarge" || "r8g.16xlarge" || "r8g.24xlarge" || "r8g.48xlarge" || "r8g.metal-24xl" || "r8g.metal-48xl" || "mac2-m1ultra.metal" || "g6e.xlarge" || "g6e.2xlarge" || "g6e.4xlarge" || "g6e.8xlarge" || "g6e.12xlarge" || "g6e.16xlarge" || "g6e.24xlarge" || "g6e.48xlarge" || "c8g.medium" || "c8g.large" || "c8g.xlarge" || "c8g.2xlarge" || "c8g.4xlarge" || "c8g.8xlarge" || "c8g.12xlarge" || "c8g.16xlarge" || "c8g.24xlarge" || "c8g.48xlarge" || "c8g.metal-24xl" || "c8g.metal-48xl" || "m8g.medium" || "m8g.large" || "m8g.xlarge" || "m8g.2xlarge" || "m8g.4xlarge" || "m8g.8xlarge" || "m8g.12xlarge" || "m8g.16xlarge" || "m8g.24xlarge" || "m8g.48xlarge" || "m8g.metal-24xl" || "m8g.metal-48xl" || "x8g.medium" || "x8g.large" || "x8g.xlarge" || "x8g.2xlarge" || "x8g.4xlarge" || "x8g.8xlarge" || "x8g.12xlarge" || "x8g.16xlarge" || "x8g.24xlarge" || "x8g.48xlarge" || "x8g.metal-24xl" || "x8g.metal-48xl" || "i7ie.large" || "i7ie.xlarge" || "i7ie.2xlarge" || "i7ie.3xlarge" || "i7ie.6xlarge" || "i7ie.12xlarge" || "i7ie.18xlarge" || "i7ie.24xlarge" || "i7ie.48xlarge" || "i8g.large" || "i8g.xlarge" || "i8g.2xlarge" || "i8g.4xlarge" || "i8g.8xlarge" || "i8g.12xlarge" || "i8g.16xlarge" || "i8g.24xlarge" || "i8g.metal-24xl" || "u7i-6tb.112xlarge" || "u7i-8tb.112xlarge" || "u7inh-32tb.480xlarge" || "p5e.48xlarge" || "p5en.48xlarge" || "f2.12xlarge" || "f2.48xlarge" || "trn2.48xlarge" || "c7i-flex.12xlarge" || "c7i-flex.16xlarge" || "m7i-flex.12xlarge" || "m7i-flex.16xlarge" || "i7ie.metal-24xl" || "i7ie.metal-48xl" || "i8g.48xlarge" || "c8gd.medium" || "c8gd.large" || "c8gd.xlarge" || "c8gd.2xlarge" || "c8gd.4xlarge" || "c8gd.8xlarge" || "c8gd.12xlarge" || "c8gd.16xlarge" || "c8gd.24xlarge" || "c8gd.48xlarge" || "c8gd.metal-24xl" || "c8gd.metal-48xl" || "i7i.large" || "i7i.xlarge" || "i7i.2xlarge" || "i7i.4xlarge" || "i7i.8xlarge" || "i7i.12xlarge" || "i7i.16xlarge" || "i7i.24xlarge" || "i7i.48xlarge" || "i7i.metal-24xl" || "i7i.metal-48xl" || "p6-b200.48xlarge" || "m8gd.medium" || "m8gd.large" || "m8gd.xlarge" || "m8gd.2xlarge" || "m8gd.4xlarge" || "m8gd.8xlarge" || "m8gd.12xlarge" || "m8gd.16xlarge" || "m8gd.24xlarge" || "m8gd.48xlarge" || "m8gd.metal-24xl" || "m8gd.metal-48xl" || "r8gd.medium" || "r8gd.large" || "r8gd.xlarge" || "r8gd.2xlarge" || "r8gd.4xlarge" || "r8gd.8xlarge" || "r8gd.12xlarge" || "r8gd.16xlarge" || "r8gd.24xlarge" || "r8gd.48xlarge" || "r8gd.metal-24xl" || "r8gd.metal-48xl" || "c8gn.medium" || "c8gn.large" || "c8gn.xlarge" || "c8gn.2xlarge" || "c8gn.4xlarge" || "c8gn.8xlarge" || "c8gn.12xlarge" || "c8gn.16xlarge" || "c8gn.24xlarge" || "c8gn.48xlarge" || "c8gn.metal-24xl" || "c8gn.metal-48xl" || "f2.6xlarge" || "p6e-gb200.36xlarge" || "g6f.large" || "g6f.xlarge" || "g6f.2xlarge" || "g6f.4xlarge" || "gr6f.4xlarge" || "p5.4xlarge" || "r8i.large" || "r8i.xlarge" || "r8i.2xlarge" || "r8i.4xlarge" || "r8i.8xlarge" || "r8i.12xlarge" || "r8i.16xlarge" || "r8i.24xlarge" || "r8i.32xlarge" || "r8i.48xlarge" || "r8i.96xlarge" || "r8i.metal-48xl" || "r8i.metal-96xl" || "r8i-flex.large" || "r8i-flex.xlarge" || "r8i-flex.2xlarge" || "r8i-flex.4xlarge" || "r8i-flex.8xlarge" || "r8i-flex.12xlarge" || "r8i-flex.16xlarge" || "m8i.large" || "m8i.xlarge" || "m8i.2xlarge" || "m8i.4xlarge" || "m8i.8xlarge" || "m8i.12xlarge" || "m8i.16xlarge" || "m8i.24xlarge" || "m8i.32xlarge" || "m8i.48xlarge" || "m8i.96xlarge" || "m8i.metal-48xl" || "m8i.metal-96xl" || "m8i-flex.large" || "m8i-flex.xlarge" || "m8i-flex.2xlarge" || "m8i-flex.4xlarge" || "m8i-flex.8xlarge" || "m8i-flex.12xlarge" || "m8i-flex.16xlarge" || "i8ge.large" || "i8ge.xlarge" || "i8ge.2xlarge" || "i8ge.3xlarge" || "i8ge.6xlarge" || "i8ge.12xlarge" || "i8ge.18xlarge" || "i8ge.24xlarge" || "i8ge.48xlarge" || "i8ge.metal-24xl" || "i8ge.metal-48xl" || "mac-m4.metal" || "mac-m4pro.metal" || "r8gn.medium" || "r8gn.large" || "r8gn.xlarge" || "r8gn.2xlarge" || "r8gn.4xlarge" || "r8gn.8xlarge" || "r8gn.12xlarge" || "r8gn.16xlarge" || "r8gn.24xlarge" || "r8gn.48xlarge" || "r8gn.metal-24xl" || "r8gn.metal-48xl" || "c8i.large" || "c8i.xlarge" || "c8i.2xlarge" || "c8i.4xlarge" || "c8i.8xlarge" || "c8i.12xlarge" || "c8i.16xlarge" || "c8i.24xlarge" || "c8i.32xlarge" || "c8i.48xlarge" || "c8i.96xlarge" || "c8i.metal-48xl" || "c8i.metal-96xl" || "c8i-flex.large" || "c8i-flex.xlarge" || "c8i-flex.2xlarge" || "c8i-flex.4xlarge" || "c8i-flex.8xlarge" || "c8i-flex.12xlarge" || "c8i-flex.16xlarge" || "r8gb.medium" || "r8gb.large" || "r8gb.xlarge" || "r8gb.2xlarge" || "r8gb.4xlarge" || "r8gb.8xlarge" || "r8gb.12xlarge" || "r8gb.16xlarge" || "r8gb.24xlarge" || "r8gb.metal-24xl" || "m8a.medium" || "m8a.large" || "m8a.xlarge" || "m8a.2xlarge" || "m8a.4xlarge" || "m8a.8xlarge" || "m8a.12xlarge" || "m8a.16xlarge" || "m8a.24xlarge" || "m8a.48xlarge" || "m8a.metal-24xl" || "m8a.metal-48xl" || "trn2.3xlarge" || "r8a.medium" || "r8a.large" || "r8a.xlarge" || "r8a.2xlarge" || "r8a.4xlarge" || "r8a.8xlarge" || "r8a.12xlarge" || "r8a.16xlarge" || "r8a.24xlarge" || "r8a.48xlarge" || "r8a.metal-24xl" || "r8a.metal-48xl" || "p6-b300.48xlarge" || "c8a.medium" || "c8a.large" || "c8a.xlarge" || "c8a.2xlarge" || "c8a.4xlarge" || "c8a.8xlarge" || "c8a.12xlarge" || "c8a.16xlarge" || "c8a.24xlarge" || "c8a.48xlarge" || "c8a.metal-24xl" || "c8a.metal-48xl" || "c8gb.12xlarge" || "c8gb.16xlarge" || "c8gb.24xlarge" || "c8gb.2xlarge" || "c8gb.4xlarge" || "c8gb.8xlarge" || "c8gb.large" || "c8gb.medium" || "c8gb.metal-24xl" || "c8gb.xlarge" || "c8gb.48xlarge" || "c8gb.metal-48xl" || "m8gb.12xlarge" || "m8gb.16xlarge" || "m8gb.24xlarge" || "m8gb.2xlarge" || "m8gb.4xlarge" || "m8gb.8xlarge" || "m8gb.large" || "m8gb.medium" || "m8gb.xlarge" || "m8gb.48xlarge" || "m8gb.metal-24xl" || "m8gb.metal-48xl" || "m8gn.12xlarge" || "m8gn.16xlarge" || "m8gn.24xlarge" || "m8gn.2xlarge" || "m8gn.48xlarge" || "m8gn.4xlarge" || "m8gn.8xlarge" || "m8gn.large" || "m8gn.medium" || "m8gn.xlarge" || "m8gn.metal-24xl" || "m8gn.metal-48xl" || "x8aedz.12xlarge" || "x8aedz.24xlarge" || "x8aedz.3xlarge" || "x8aedz.6xlarge" || "x8aedz.large" || "x8aedz.metal-12xl" || "x8aedz.metal-24xl" || "x8aedz.xlarge" || "m8azn.medium" || "m8azn.large" || "m8azn.xlarge" || "m8azn.3xlarge" || "m8azn.6xlarge" || "m8azn.12xlarge" || "m8azn.24xlarge" || "m8azn.metal-12xl" || "m8azn.metal-24xl" || "x8i.large" || "x8i.xlarge" || "x8i.2xlarge" || "x8i.4xlarge" || "x8i.8xlarge" || "x8i.12xlarge" || "x8i.16xlarge" || "x8i.24xlarge" || "x8i.32xlarge" || "x8i.48xlarge" || "x8i.64xlarge" || "x8i.96xlarge" || "x8i.metal-48xl" || "x8i.metal-96xl" || "mac-m4max.metal" || "g7e.2xlarge" || "g7e.4xlarge" || "g7e.8xlarge" || "g7e.12xlarge" || "g7e.24xlarge" || "g7e.48xlarge" || "r8id.large" || "r8id.xlarge" || "r8id.2xlarge" || "r8id.4xlarge" || "r8id.8xlarge" || "r8id.12xlarge" || "r8id.16xlarge" || "r8id.24xlarge" || "r8id.32xlarge" || "r8id.48xlarge" || "r8id.96xlarge" || "r8id.metal-48xl" || "r8id.metal-96xl" || "c8id.large" || "c8id.xlarge" || "c8id.2xlarge" || "c8id.4xlarge" || "c8id.8xlarge" || "c8id.12xlarge" || "c8id.16xlarge" || "c8id.24xlarge" || "c8id.32xlarge" || "c8id.48xlarge" || "c8id.96xlarge" || "c8id.metal-48xl" || "c8id.metal-96xl" || "m8id.large" || "m8id.xlarge" || "m8id.2xlarge" || "m8id.4xlarge" || "m8id.8xlarge" || "m8id.12xlarge" || "m8id.16xlarge" || "m8id.24xlarge" || "m8id.32xlarge" || "m8id.48xlarge" || "m8id.96xlarge" || "m8id.metal-48xl" || "m8id.metal-96xl" || "hpc8a.96xlarge" || "c8in.large" || "c8in.xlarge" || "c8in.2xlarge" || "c8in.4xlarge" || "c8in.8xlarge" || "c8in.12xlarge" || "c8in.16xlarge" || "c8in.24xlarge" || "c8in.32xlarge" || "c8in.48xlarge" || "c8in.96xlarge" || "c8in.metal-48xl" || "c8in.metal-96xl" || "c8ib.large" || "c8ib.xlarge" || "c8ib.2xlarge" || "c8ib.4xlarge" || "c8ib.8xlarge" || "c8ib.12xlarge" || "c8ib.16xlarge" || "c8ib.24xlarge" || "c8ib.32xlarge" || "c8ib.48xlarge" || "c8ib.96xlarge" || "c8ib.metal-48xl" || "c8ib.metal-96xl" || "r8in.large" || "r8in.xlarge" || "r8in.2xlarge" || "r8in.4xlarge" || "r8in.8xlarge" || "r8in.12xlarge" || "r8in.16xlarge" || "r8in.24xlarge" || "r8in.32xlarge" || "r8in.48xlarge" || "r8in.96xlarge" || "r8ib.large" || "r8ib.xlarge" || "r8ib.2xlarge" || "r8ib.4xlarge" || "r8ib.8xlarge" || "r8ib.12xlarge" || "r8ib.16xlarge" || "r8ib.24xlarge" || "r8ib.32xlarge" || "r8ib.48xlarge" || "r8ib.96xlarge" || "m8in.large" || "m8in.xlarge" || "m8in.2xlarge" || "m8in.4xlarge" || "m8in.8xlarge" || "m8in.12xlarge" || "m8in.16xlarge" || "m8in.24xlarge" || "m8in.32xlarge" || "m8in.48xlarge" || "m8in.96xlarge" || "m8ib.large" || "m8ib.xlarge" || "m8ib.2xlarge" || "m8ib.4xlarge" || "m8ib.8xlarge" || "m8ib.12xlarge" || "m8ib.16xlarge" || "m8ib.24xlarge" || "m8ib.32xlarge" || "m8ib.48xlarge" || "m8ib.96xlarge" || "m8ine.large" || "m8ine.xlarge" || "m8ine.2xlarge" || "m8ine.4xlarge" || "m8ine.8xlarge" || "m8ine.12xlarge" || "c8ine.large" || "c8ine.xlarge" || "c8ine.2xlarge" || "c8ine.4xlarge" || "c8ine.8xlarge" || "c8ine.12xlarge" || "m8idn.large" || "m8idn.xlarge" || "m8idn.2xlarge" || "m8idn.4xlarge" || "m8idn.8xlarge" || "m8idn.12xlarge" || "m8idn.16xlarge" || "m8idn.24xlarge" || "m8idn.32xlarge" || "m8idn.48xlarge" || "m8idn.96xlarge" || "r8idn.large" || "r8idn.xlarge" || "r8idn.2xlarge" || "r8idn.4xlarge" || "r8idn.8xlarge" || "r8idn.12xlarge" || "r8idn.16xlarge" || "r8idn.24xlarge" || "r8idn.32xlarge" || "r8idn.48xlarge" || "r8idn.96xlarge" || "m8idb.large" || "m8idb.xlarge" || "m8idb.2xlarge" || "m8idb.4xlarge" || "m8idb.8xlarge" || "m8idb.12xlarge" || "m8idb.16xlarge" || "m8idb.24xlarge" || "m8idb.32xlarge" || "m8idb.48xlarge" || "m8idb.96xlarge" || "r8idb.large" || "r8idb.xlarge" || "r8idb.2xlarge" || "r8idb.4xlarge" || "r8idb.8xlarge" || "r8idb.12xlarge" || "r8idb.16xlarge" || "r8idb.24xlarge" || "r8idb.32xlarge" || "r8idb.48xlarge" || "r8idb.96xlarge" || "mac-m3ultra.metal" || "m9g.large" || "m9g.xlarge" || "m9g.2xlarge" || "m9g.4xlarge" || "m9g.8xlarge" || "m9g.12xlarge" || "m9g.16xlarge" || "m9g.24xlarge" || "m9g.48xlarge" || "m9g.metal-24xl" || "m9g.metal-48xl" || "m9gd.large" || "m9gd.xlarge" || "m9gd.2xlarge" || "m9gd.4xlarge" || "m9gd.8xlarge" || "m9gd.12xlarge" || "m9gd.16xlarge" || "m9gd.24xlarge" || "m9gd.48xlarge" || "m9gd.metal-24xl" || "m9gd.metal-48xl" || "r8in.metal-48xl" || "r8in.metal-96xl" || "r8ib.metal-48xl" || "r8ib.metal-96xl" || "r8idn.metal-48xl" || "r8idn.metal-96xl" || "r8idb.metal-48xl" || "r8idb.metal-96xl" || "m8in.metal-48xl" || "m8in.metal-96xl" || "m8ib.metal-48xl" || "m8ib.metal-96xl" || "m8idn.metal-48xl" || "m8idn.metal-96xl" || "m8idb.metal-48xl" || "m8idb.metal-96xl" || "g7.2xlarge" || "g7.4xlarge" || "g7.8xlarge" || "g7.12xlarge" || "g7.24xlarge" || "g7.48xlarge" || "c9g.medium" || "c9g.large" || "c9g.xlarge" || "c9g.2xlarge" || "c9g.4xlarge" || "c9g.8xlarge" || "c9g.12xlarge" || "c9g.16xlarge" || "c9g.24xlarge" || "c9g.48xlarge" || "c9g.metal-48xl" || "c9gd.medium" || "c9gd.large" || "c9gd.xlarge" || "c9gd.2xlarge" || "c9gd.4xlarge" || "c9gd.8xlarge" || "c9gd.12xlarge" || "c9gd.16xlarge" || "c9gd.24xlarge" || "c9gd.48xlarge" || "c9gd.metal-48xl" || "r9g.medium" || "r9g.large" || "r9g.xlarge" || "r9g.2xlarge" || "r9g.4xlarge" || "r9g.8xlarge" || "r9g.12xlarge" || "r9g.16xlarge" || "r9g.24xlarge" || "r9g.48xlarge" || "r9g.metal-48xl" || "r9gd.medium" || "r9gd.large" || "r9gd.xlarge" || "r9gd.2xlarge" || "r9gd.4xlarge" || "r9gd.8xlarge" || "r9gd.12xlarge" || "r9gd.16xlarge" || "r9gd.24xlarge" || "r9gd.48xlarge" || "r9gd.metal-48xl" || "m9g.medium" || "t8i.nano" || "t8i.micro" || "t8i.small" || "t8i.medium" || "i8g.metal-48xl" || "r8gb.48xlarge" || "r8gb.metal-48xl" || "m9gd.medium" || "trn2u.48xlarge" || "t9g.nano" || "t9g.micro" || "t9g.small" || "t9g.medium" || "g7.metal" || "trn3.48xlarge" || "i9g.large" || "i9g.xlarge" || "i9g.2xlarge" || "i9g.4xlarge" || "i9g.8xlarge" || "i9g.12xlarge" || "i9g.16xlarge" || "i9g.24xlarge" || "i9g.48xlarge" || "i9g.metal-48xl" || "i9ge.large" || "i9ge.xlarge" || "i9ge.2xlarge" || "i9ge.3xlarge" || "i9ge.6xlarge" || "i9ge.12xlarge" || "i9ge.18xlarge" || "i9ge.24xlarge" || "i9ge.48xlarge" || "i9ge.metal-48xl" || "x9g.medium" || "x9g.large" || "x9g.xlarge" || "x9g.2xlarge" || "x9g.4xlarge" || "x9g.12xlarge" || "x9g.24xlarge" || "x9g.48xlarge" || "x9g.metal-48xl" || "x9gd.medium" || "x9gd.large" || "x9gd.xlarge" || "x9gd.2xlarge" || "x9gd.4xlarge" || "x9gd.12xlarge" || "x9gd.24xlarge" || "x9gd.48xlarge" || "x9gd.metal-48xl" || "p7-verarubin.88xlarge" || "p7-rubin.48xlarge",
 * //       LaunchTime: new Date("TIMESTAMP"),
 * //       Placement: { // Placement
 * //         AvailabilityZoneId: "STRING_VALUE",
 * //         Affinity: "STRING_VALUE",
 * //         GroupName: "STRING_VALUE",
 * //         PartitionNumber: Number("int"),
 * //         HostId: "STRING_VALUE",
 * //         Tenancy: "default" || "dedicated" || "host",
 * //         SpreadDomain: "STRING_VALUE",
 * //         HostResourceGroupArn: "STRING_VALUE",
 * //         GroupId: "STRING_VALUE",
 * //         AvailabilityZone: "STRING_VALUE",
 * //       },
 * //       KernelId: "STRING_VALUE",
 * //       RamdiskId: "STRING_VALUE",
 * //       Platform: "Windows",
 * //       Monitoring: { // Monitoring
 * //         MetricCategoryIds: [ // MetricCategoryIdList
 * //           "STRING_VALUE",
 * //         ],
 * //         State: "disabled" || "disabling" || "enabled" || "pending",
 * //       },
 * //       SubnetId: "STRING_VALUE",
 * //       VpcId: "STRING_VALUE",
 * //       PrivateIpAddress: "STRING_VALUE",
 * //       PublicIpAddress: "STRING_VALUE",
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param RunInstancesCommandInput - {@link RunInstancesCommandInput}
 * @returns {@link RunInstancesCommandOutput}
 * @see {@link RunInstancesCommandInput} for command's `input` shape.
 * @see {@link RunInstancesCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 *
 * Base exception class for all service exceptions from EC2 service.
 *
 * @example To launch an instance
 * ```javascript
 * // This example launches an instance using the specified AMI, instance type, security group, subnet, block device mapping, and tags.
 * const input = {
 *   BlockDeviceMappings: [
 *     {
 *       DeviceName: "/dev/sdh",
 *       Ebs: {
 *         VolumeSize: 100
 *       }
 *     }
 *   ],
 *   ImageId: "ami-abc12345",
 *   InstanceType: "t2.micro",
 *   KeyName: "my-key-pair",
 *   MaxCount: 1,
 *   MinCount: 1,
 *   SecurityGroupIds: [
 *     "sg-1a2b3c4d"
 *   ],
 *   SubnetId: "subnet-6e7f829e",
 *   TagSpecifications: [
 *     {
 *       ResourceType: "instance",
 *       Tags: [
 *         {
 *           Key: "Purpose",
 *           Value: "test"
 *         }
 *       ]
 *     }
 *   ]
 * };
 * const command = new RunInstancesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class RunInstancesCommand extends command<RunInstancesCommandInput, RunInstancesCommandOutput>(
  _ep0,
  _mw0,
  "RunInstances",
  RunInstances$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RunInstancesRequest;
      output: Reservation;
    };
    sdk: {
      input: RunInstancesCommandInput;
      output: RunInstancesCommandOutput;
    };
  };
}
