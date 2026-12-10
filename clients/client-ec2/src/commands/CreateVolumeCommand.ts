// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { Volume } from "../models/models_0";
import type { CreateVolumeRequest } from "../models/models_2";
import { CreateVolume$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateVolumeCommand}.
 */
export interface CreateVolumeCommandInput extends CreateVolumeRequest {}
/**
 * @public
 *
 * The output of {@link CreateVolumeCommand}.
 */
export interface CreateVolumeCommandOutput extends Volume, __MetadataBearer {}

/**
 * <p>Creates an EBS volume that can be attached to an instance in the same Availability Zone.</p>
 *          <p>You can create a new empty volume or restore a volume from an EBS snapshot.
 *       Any Amazon Web Services Marketplace product codes from the snapshot are propagated to the volume.</p>
 *          <p>You can create encrypted volumes. Encrypted volumes must be attached to instances that
 *       support Amazon EBS encryption. Volumes that are created from encrypted snapshots are also automatically
 *       encrypted. For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/ebs-encryption.html">Amazon EBS encryption</a>
 *       in the <i>Amazon EBS User Guide</i>.</p>
 *          <p>You can tag your volumes during creation. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_Tags.html">Tag your Amazon EC2
 *         resources</a> in the <i>Amazon EC2 User Guide</i>.</p>
 *          <p>For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/ebs-creating-volume.html">Create an Amazon EBS volume</a> in the
 *         <i>Amazon EBS User Guide</i>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, CreateVolumeCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, CreateVolumeCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // CreateVolumeRequest
 *   AvailabilityZone: "STRING_VALUE",
 *   AvailabilityZoneId: "STRING_VALUE",
 *   Encrypted: true || false,
 *   Iops: Number("int"),
 *   KmsKeyId: "STRING_VALUE",
 *   OutpostArn: "STRING_VALUE",
 *   Size: Number("int"),
 *   SnapshotId: "STRING_VALUE",
 *   VolumeType: "standard" || "io1" || "io2" || "gp2" || "sc1" || "st1" || "gp3" || "gp3a" || "io2a",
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
 *   MultiAttachEnabled: true || false,
 *   Throughput: Number("int"),
 *   ClientToken: "STRING_VALUE",
 *   VolumePlacement: { // VolumePlacement
 *     GroupId: "STRING_VALUE",
 *     PartitionNumber: Number("int"),
 *   },
 *   VolumeInitializationRate: Number("int"),
 *   Operator: { // OperatorRequest
 *     Principal: "STRING_VALUE",
 *   },
 *   MultiAvailabilityZoneConfiguration: { // MultiAvailabilityZoneVolumeConfigurationRequest
 *     ConfigurationType: "multi-az-1",
 *     StandbyAvailabilityZones: [ // StandbyVolumeAvailabilityZonesRequestList
 *       { // StandbyVolumeAvailabilityZoneRequest
 *         AvailabilityZone: "STRING_VALUE",
 *         AvailabilityZoneId: "STRING_VALUE",
 *       },
 *     ],
 *   },
 *   TrimOnAttach: "enabled" || "disabled",
 *   DryRun: true || false,
 * };
 * const command = new CreateVolumeCommand(input);
 * const response = await client.send(command);
 * // { // Volume
 * //   AvailabilityZoneId: "STRING_VALUE",
 * //   OutpostArn: "STRING_VALUE",
 * //   SourceVolumeId: "STRING_VALUE",
 * //   Iops: Number("int"),
 * //   Tags: [ // TagList
 * //     { // Tag
 * //       Key: "STRING_VALUE",
 * //       Value: "STRING_VALUE",
 * //     },
 * //   ],
 * //   VolumeType: "standard" || "io1" || "io2" || "gp2" || "sc1" || "st1" || "gp3" || "gp3a" || "io2a",
 * //   FastRestored: true || false,
 * //   MultiAttachEnabled: true || false,
 * //   Throughput: Number("int"),
 * //   SseType: "sse-ebs" || "sse-kms" || "none",
 * //   Operator: { // OperatorResponse
 * //     Managed: true || false,
 * //     Principal: "STRING_VALUE",
 * //     HiddenByDefault: true || false,
 * //   },
 * //   VolumeInitializationRate: Number("int"),
 * //   VolumePlacement: { // VolumePlacementResponse
 * //     GroupId: "STRING_VALUE",
 * //     PartitionNumber: Number("int"),
 * //   },
 * //   VolumeArn: "STRING_VALUE",
 * //   OwnerId: "STRING_VALUE",
 * //   MultiAvailabilityZoneConfiguration: { // MultiAvailabilityZoneVolumeConfiguration
 * //     ConfigurationType: "multi-az-1",
 * //     StandbyAvailabilityZones: [ // StandbyVolumeAvailabilityZoneList
 * //       { // StandbyVolumeAvailabilityZone
 * //         AvailabilityZone: "STRING_VALUE",
 * //         AvailabilityZoneId: "STRING_VALUE",
 * //       },
 * //     ],
 * //   },
 * //   TrimOnAttach: "enabled" || "disabled",
 * //   VolumeId: "STRING_VALUE",
 * //   Size: Number("int"),
 * //   SnapshotId: "STRING_VALUE",
 * //   AvailabilityZone: "STRING_VALUE",
 * //   State: "creating" || "available" || "in-use" || "deleting" || "deleted" || "error",
 * //   CreateTime: new Date("TIMESTAMP"),
 * //   Attachments: [ // VolumeAttachmentList
 * //     { // VolumeAttachment
 * //       DeleteOnTermination: true || false,
 * //       AssociatedResource: "STRING_VALUE",
 * //       InstanceOwningService: "STRING_VALUE",
 * //       EbsCardIndex: Number("int"),
 * //       AvailabilityZone: "STRING_VALUE",
 * //       AvailabilityZoneId: "STRING_VALUE",
 * //       TrimState: "enabled" || "disabled",
 * //       VolumeId: "STRING_VALUE",
 * //       InstanceId: "STRING_VALUE",
 * //       Device: "STRING_VALUE",
 * //       State: "attaching" || "attached" || "detaching" || "detached" || "busy",
 * //       AttachTime: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   Encrypted: true || false,
 * //   KmsKeyId: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param CreateVolumeCommandInput - {@link CreateVolumeCommandInput}
 * @returns {@link CreateVolumeCommandOutput}
 * @see {@link CreateVolumeCommandInput} for command's `input` shape.
 * @see {@link CreateVolumeCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To create a volume that reports TRIM support
 * ```javascript
 * // This example creates a 100 GiB General Purpose SSD (gp3a) volume in the Availability Zone ``us-east-1a`` that reports TRIM support to the operating system when it is attached to an instance.
 * const input = {
 *   AvailabilityZone: "us-east-1a",
 *   Size: 100,
 *   TrimOnAttach: "enabled",
 *   VolumeType: "gp3a"
 * };
 * const command = new CreateVolumeCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   AvailabilityZone: "us-east-1a",
 *   AvailabilityZoneId: "use1-az1",
 *   CreateTime: "2026-11-23T18:52:32.724Z",
 *   Iops: 3000,
 *   MultiAttachEnabled: false,
 *   Size: 100,
 *   SnapshotId: "",
 *   State: "creating",
 *   Throughput: 125,
 *   TrimOnAttach: "enabled",
 *   VolumeId: "vol-1234567890abcdef0",
 *   VolumeType: "gp3a"
 * }
 * *\/
 * ```
 *
 * @example To create a Multi-AZ volume
 * ```javascript
 * // This example creates a 100 GiB General Purpose SSD (gp3) Multi-AZ volume with its active replica in the Availability Zone ``us-east-1a`` and its standby replica in the Availability Zone ``us-east-1b``.
 * const input = {
 *   AvailabilityZone: "us-east-1a",
 *   MultiAvailabilityZoneConfiguration: {
 *     ConfigurationType: "multi-az-1",
 *     StandbyAvailabilityZones: [
 *       {
 *         AvailabilityZone: "us-east-1b"
 *       }
 *     ]
 *   },
 *   Size: 100,
 *   VolumeType: "gp3"
 * };
 * const command = new CreateVolumeCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   AvailabilityZone: "us-east-1a",
 *   AvailabilityZoneId: "use1-az1",
 *   CreateTime: "2026-11-11T18:52:32.724Z",
 *   Iops: 3000,
 *   MultiAttachEnabled: false,
 *   MultiAvailabilityZoneConfiguration: {
 *     ConfigurationType: "multi-az-1",
 *     StandbyAvailabilityZones: [
 *       {
 *         AvailabilityZone: "us-east-1b",
 *         AvailabilityZoneId: "use1-az2"
 *       }
 *     ]
 *   },
 *   Size: 100,
 *   SnapshotId: "",
 *   State: "creating",
 *   Throughput: 125,
 *   VolumeId: "vol-1234567890abcdef0",
 *   VolumeType: "gp3"
 * }
 * *\/
 * ```
 *
 * @example To create a new Provisioned IOPS (SSD) volume from a snapshot
 * ```javascript
 * // This example creates a new Provisioned IOPS (SSD) volume with 1000 provisioned IOPS from a snapshot in the Availability Zone ``us-east-1a``.
 * const input = {
 *   AvailabilityZone: "us-east-1a",
 *   Iops: 1000,
 *   SnapshotId: "snap-066877671789bd71b",
 *   VolumeType: "io1"
 * };
 * const command = new CreateVolumeCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Attachments:   [],
 *   AvailabilityZone: "us-east-1a",
 *   CreateTime: "2016-08-29T18:52:32.724Z",
 *   Iops: 1000,
 *   Size: 500,
 *   SnapshotId: "snap-066877671789bd71b",
 *   State: "creating",
 *   Tags:   [],
 *   VolumeId: "vol-1234567890abcdef0",
 *   VolumeType: "io1"
 * }
 * *\/
 * ```
 *
 * @example To create a new volume
 * ```javascript
 * // This example creates an 80 GiB General Purpose (SSD) volume in the Availability Zone ``us-east-1a``.
 * const input = {
 *   AvailabilityZone: "us-east-1a",
 *   Size: 80,
 *   VolumeType: "gp2"
 * };
 * const command = new CreateVolumeCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   AvailabilityZone: "us-east-1a",
 *   CreateTime: "2016-08-29T18:52:32.724Z",
 *   Encrypted: false,
 *   Iops: 240,
 *   Size: 80,
 *   SnapshotId: "",
 *   State: "creating",
 *   VolumeId: "vol-6b60b7c7",
 *   VolumeType: "gp2"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateVolumeCommand extends command<CreateVolumeCommandInput, CreateVolumeCommandOutput>(
  _ep0,
  _mw0,
  "CreateVolume",
  CreateVolume$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateVolumeRequest;
      output: Volume;
    };
    sdk: {
      input: CreateVolumeCommandInput;
      output: CreateVolumeCommandOutput;
    };
  };
}
