// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DescribeVolumesRequest } from "../models/models_5";
import type { DescribeVolumesResult } from "../models/models_6";
import { DescribeVolumes$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeVolumesCommand}.
 */
export interface DescribeVolumesCommandInput extends DescribeVolumesRequest {}
/**
 * @public
 *
 * The output of {@link DescribeVolumesCommand}.
 */
export interface DescribeVolumesCommandOutput extends DescribeVolumesResult, __MetadataBearer {}

/**
 * <p>Describes the specified EBS volumes or all of your EBS volumes.</p>
 *          <p>If you are describing a long list of volumes, we recommend that you paginate the output to make the list
 *       more manageable. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Query-Requests.html#api-pagination">Pagination</a>.</p>
 *          <p>For more information about EBS volumes, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html">Amazon EBS volumes</a> in the <i>Amazon EBS User Guide</i>.</p>
 *          <important>
 *             <p>We strongly recommend using only paginated requests. Unpaginated requests are
 *         susceptible to throttling and timeouts.</p>
 *          </important>
 *          <note>
 *             <p>The order of the elements in the response, including those within nested
 *         structures, might vary. Applications should not assume the elements appear in a
 *         particular order.</p>
 *          </note>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DescribeVolumesCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DescribeVolumesCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DescribeVolumesRequest
 *   VolumeIds: [ // VolumeIdStringList
 *     "STRING_VALUE",
 *   ],
 *   IncludeManagedResources: true || false,
 *   DryRun: true || false,
 *   Filters: [ // FilterList
 *     { // Filter
 *       Name: "STRING_VALUE",
 *       Values: [ // ValueStringList
 *         "STRING_VALUE",
 *       ],
 *     },
 *   ],
 *   NextToken: "STRING_VALUE",
 *   MaxResults: Number("int"),
 * };
 * const command = new DescribeVolumesCommand(input);
 * const response = await client.send(command);
 * // { // DescribeVolumesResult
 * //   NextToken: "STRING_VALUE",
 * //   Volumes: [ // VolumeList
 * //     { // Volume
 * //       AvailabilityZoneId: "STRING_VALUE",
 * //       OutpostArn: "STRING_VALUE",
 * //       SourceVolumeId: "STRING_VALUE",
 * //       Iops: Number("int"),
 * //       Tags: [ // TagList
 * //         { // Tag
 * //           Key: "STRING_VALUE",
 * //           Value: "STRING_VALUE",
 * //         },
 * //       ],
 * //       VolumeType: "standard" || "io1" || "io2" || "gp2" || "sc1" || "st1" || "gp3" || "gp3a" || "io2a",
 * //       FastRestored: true || false,
 * //       MultiAttachEnabled: true || false,
 * //       Throughput: Number("int"),
 * //       SseType: "sse-ebs" || "sse-kms" || "none",
 * //       Operator: { // OperatorResponse
 * //         Managed: true || false,
 * //         Principal: "STRING_VALUE",
 * //         HiddenByDefault: true || false,
 * //       },
 * //       VolumeInitializationRate: Number("int"),
 * //       VolumePlacement: { // VolumePlacementResponse
 * //         GroupId: "STRING_VALUE",
 * //         PartitionNumber: Number("int"),
 * //       },
 * //       VolumeArn: "STRING_VALUE",
 * //       OwnerId: "STRING_VALUE",
 * //       MultiAvailabilityZoneConfiguration: { // MultiAvailabilityZoneVolumeConfiguration
 * //         ConfigurationType: "multi-az-1",
 * //         StandbyAvailabilityZones: [ // StandbyVolumeAvailabilityZoneList
 * //           { // StandbyVolumeAvailabilityZone
 * //             AvailabilityZone: "STRING_VALUE",
 * //             AvailabilityZoneId: "STRING_VALUE",
 * //           },
 * //         ],
 * //       },
 * //       TrimOnAttach: "enabled" || "disabled",
 * //       VolumeId: "STRING_VALUE",
 * //       Size: Number("int"),
 * //       SnapshotId: "STRING_VALUE",
 * //       AvailabilityZone: "STRING_VALUE",
 * //       State: "creating" || "available" || "in-use" || "deleting" || "deleted" || "error",
 * //       CreateTime: new Date("TIMESTAMP"),
 * //       Attachments: [ // VolumeAttachmentList
 * //         { // VolumeAttachment
 * //           DeleteOnTermination: true || false,
 * //           AssociatedResource: "STRING_VALUE",
 * //           InstanceOwningService: "STRING_VALUE",
 * //           EbsCardIndex: Number("int"),
 * //           AvailabilityZone: "STRING_VALUE",
 * //           AvailabilityZoneId: "STRING_VALUE",
 * //           TrimState: "enabled" || "disabled",
 * //           VolumeId: "STRING_VALUE",
 * //           InstanceId: "STRING_VALUE",
 * //           Device: "STRING_VALUE",
 * //           State: "attaching" || "attached" || "detaching" || "detached" || "busy",
 * //           AttachTime: new Date("TIMESTAMP"),
 * //         },
 * //       ],
 * //       Encrypted: true || false,
 * //       KmsKeyId: "STRING_VALUE",
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param DescribeVolumesCommandInput - {@link DescribeVolumesCommandInput}
 * @returns {@link DescribeVolumesCommandOutput}
 * @see {@link DescribeVolumesCommandInput} for command's `input` shape.
 * @see {@link DescribeVolumesCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To describe the TRIM setting and state of a volume
 * ```javascript
 * // This example describes the volume ``vol-1234567890abcdef0``. The response shows the volume's TrimOnAttach setting and the TrimState of its attachment to the instance ``i-1234567890abcdef0``.
 * const input = {
 *   VolumeIds: [
 *     "vol-1234567890abcdef0"
 *   ]
 * };
 * const command = new DescribeVolumesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Volumes: [
 *     {
 *       Attachments: [
 *         {
 *           AttachTime: "2026-11-23T19:02:11.000Z",
 *           DeleteOnTermination: false,
 *           Device: "/dev/sdf",
 *           InstanceId: "i-1234567890abcdef0",
 *           State: "attached",
 *           TrimState: "enabled",
 *           VolumeId: "vol-1234567890abcdef0"
 *         }
 *       ],
 *       AvailabilityZone: "us-east-1a",
 *       AvailabilityZoneId: "use1-az1",
 *       CreateTime: "2026-11-23T18:52:32.724Z",
 *       Encrypted: false,
 *       Iops: 3000,
 *       MultiAttachEnabled: false,
 *       Size: 100,
 *       SnapshotId: "",
 *       State: "in-use",
 *       Throughput: 125,
 *       TrimOnAttach: "enabled",
 *       VolumeId: "vol-1234567890abcdef0",
 *       VolumeType: "gp3a"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @example To describe a Multi-AZ volume
 * ```javascript
 * // This example describes the Multi-AZ volume ``vol-1234567890abcdef0``. The response includes the volume's Multi-AZ configuration, which lists its standby Availability Zone.
 * const input = {
 *   VolumeIds: [
 *     "vol-1234567890abcdef0"
 *   ]
 * };
 * const command = new DescribeVolumesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Volumes: [
 *     {
 *       Attachments:       [],
 *       AvailabilityZone: "us-east-1a",
 *       AvailabilityZoneId: "use1-az1",
 *       CreateTime: "2026-11-11T18:52:32.724Z",
 *       Encrypted: false,
 *       Iops: 3000,
 *       MultiAttachEnabled: false,
 *       MultiAvailabilityZoneConfiguration: {
 *         ConfigurationType: "multi-az-1",
 *         StandbyAvailabilityZones: [
 *           {
 *             AvailabilityZone: "us-east-1b",
 *             AvailabilityZoneId: "use1-az2"
 *           }
 *         ]
 *       },
 *       Size: 100,
 *       SnapshotId: "",
 *       State: "available",
 *       Throughput: 125,
 *       VolumeId: "vol-1234567890abcdef0",
 *       VolumeType: "gp3"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @example To describe all volumes
 * ```javascript
 * // This example describes all of your volumes in the default region.
 * const input = { /* empty *\/ };
 * const command = new DescribeVolumesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   NextToken: "",
 *   Volumes: [
 *     {
 *       Attachments: [
 *         {
 *           AttachTime: "2013-12-18T22:35:00.000Z",
 *           DeleteOnTermination: true,
 *           Device: "/dev/sda1",
 *           InstanceId: "i-1234567890abcdef0",
 *           State: "attached",
 *           VolumeId: "vol-049df61146c4d7901"
 *         }
 *       ],
 *       AvailabilityZone: "us-east-1a",
 *       CreateTime: "2013-12-18T22:35:00.084Z",
 *       Size: 8,
 *       SnapshotId: "snap-1234567890abcdef0",
 *       State: "in-use",
 *       VolumeId: "vol-049df61146c4d7901",
 *       VolumeType: "standard"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @example To describe volumes that are attached to a specific instance
 * ```javascript
 * // This example describes all volumes that are both attached to the instance with the ID i-1234567890abcdef0 and set to delete when the instance terminates.
 * const input = {
 *   Filters: [
 *     {
 *       Name: "attachment.instance-id",
 *       Values: [
 *         "i-1234567890abcdef0"
 *       ]
 *     },
 *     {
 *       Name: "attachment.delete-on-termination",
 *       Values: [
 *         "true"
 *       ]
 *     }
 *   ]
 * };
 * const command = new DescribeVolumesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Volumes: [
 *     {
 *       Attachments: [
 *         {
 *           AttachTime: "2013-12-18T22:35:00.000Z",
 *           DeleteOnTermination: true,
 *           Device: "/dev/sda1",
 *           InstanceId: "i-1234567890abcdef0",
 *           State: "attached",
 *           VolumeId: "vol-049df61146c4d7901"
 *         }
 *       ],
 *       AvailabilityZone: "us-east-1a",
 *       CreateTime: "2013-12-18T22:35:00.084Z",
 *       Size: 8,
 *       SnapshotId: "snap-1234567890abcdef0",
 *       State: "in-use",
 *       VolumeId: "vol-049df61146c4d7901",
 *       VolumeType: "standard"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DescribeVolumesCommand extends command<DescribeVolumesCommandInput, DescribeVolumesCommandOutput>(
  _ep0,
  _mw0,
  "DescribeVolumes",
  DescribeVolumes$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeVolumesRequest;
      output: DescribeVolumesResult;
    };
    sdk: {
      input: DescribeVolumesCommandInput;
      output: DescribeVolumesCommandOutput;
    };
  };
}
