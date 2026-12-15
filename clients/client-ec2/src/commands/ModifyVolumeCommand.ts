// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ModifyVolumeRequest, ModifyVolumeResult } from "../models/models_8";
import { ModifyVolume$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ModifyVolumeCommand}.
 */
export interface ModifyVolumeCommandInput extends ModifyVolumeRequest {}
/**
 * @public
 *
 * The output of {@link ModifyVolumeCommand}.
 */
export interface ModifyVolumeCommandOutput extends ModifyVolumeResult, __MetadataBearer {}

/**
 * <p>You can modify several parameters of an existing EBS volume, including volume size, volume
 *       type, and IOPS capacity. If your EBS volume is attached to a current-generation EC2 instance
 *       type, you might be able to apply these changes without stopping the instance or detaching the
 *       volume from it. For more information about modifying EBS volumes, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modify-volume.html">Amazon EBS Elastic Volumes</a>
 *       in the <i>Amazon EBS User Guide</i>.</p>
 *          <p>When you complete a resize operation on your volume, you need to extend the volume's
 *       file-system size to take advantage of the new storage capacity. For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/recognize-expanded-volume-linux.html">Extend the file system</a>.</p>
 *          <p>For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/monitoring-volume-modifications.html">Monitor the progress of volume modifications</a> in the <i>Amazon EBS User Guide</i>.</p>
 *          <p>With previous-generation instance types, resizing an EBS volume might require detaching and
 *       reattaching the volume or stopping and restarting the instance.</p>
 *          <p>After you initiate a volume modification, you must wait for that modification to reach the
 *       <code>completed</code> state before you can initiate another modification for the same volume.
 *       You can modify a volume up to four times within a rolling 24-hour period, as long as the volume
 *       is in the <code>in-use</code> or <code>available</code> state, and all previous modifications
 *       for that volume are <code>completed</code>. If you exceed this limit, you get an error message
 *       that indicates when you can perform your next modification.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, ModifyVolumeCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, ModifyVolumeCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // ModifyVolumeRequest
 *   DryRun: true || false,
 *   VolumeId: "STRING_VALUE", // required
 *   Size: Number("int"),
 *   VolumeType: "standard" || "io1" || "io2" || "gp2" || "sc1" || "st1" || "gp3" || "gp3a" || "io2a",
 *   Iops: Number("int"),
 *   Throughput: Number("int"),
 *   MultiAttachEnabled: true || false,
 *   MultiAvailabilityZoneConfiguration: { // MultiAvailabilityZoneVolumeConfigurationModifyRequest
 *     ConfigurationType: "multi-az-1",
 *     ForceDetachStandby: true || false,
 *     StandbyAvailabilityZones: [ // StandbyVolumeAvailabilityZonesRequestList
 *       { // StandbyVolumeAvailabilityZoneRequest
 *         AvailabilityZone: "STRING_VALUE",
 *         AvailabilityZoneId: "STRING_VALUE",
 *       },
 *     ],
 *   },
 *   TrimOnAttach: "enabled" || "disabled",
 * };
 * const command = new ModifyVolumeCommand(input);
 * const response = await client.send(command);
 * // { // ModifyVolumeResult
 * //   VolumeModification: { // VolumeModification
 * //     VolumeId: "STRING_VALUE",
 * //     ModificationState: "modifying" || "optimizing" || "completed" || "failed",
 * //     StatusMessage: "STRING_VALUE",
 * //     TargetSize: Number("int"),
 * //     TargetIops: Number("int"),
 * //     TargetVolumeType: "standard" || "io1" || "io2" || "gp2" || "sc1" || "st1" || "gp3" || "gp3a" || "io2a",
 * //     TargetThroughput: Number("int"),
 * //     TargetMultiAttachEnabled: true || false,
 * //     OriginalSize: Number("int"),
 * //     OriginalIops: Number("int"),
 * //     OriginalVolumeType: "standard" || "io1" || "io2" || "gp2" || "sc1" || "st1" || "gp3" || "gp3a" || "io2a",
 * //     OriginalThroughput: Number("int"),
 * //     OriginalMultiAttachEnabled: true || false,
 * //     Progress: Number("long"),
 * //     StartTime: new Date("TIMESTAMP"),
 * //     EndTime: new Date("TIMESTAMP"),
 * //     Operator: { // OperatorResponse
 * //       Managed: true || false,
 * //       Principal: "STRING_VALUE",
 * //       HiddenByDefault: true || false,
 * //     },
 * //     OriginalMultiAvailabilityZoneConfiguration: { // MultiAvailabilityZoneVolumeConfiguration
 * //       ConfigurationType: "multi-az-1",
 * //       StandbyAvailabilityZones: [ // StandbyVolumeAvailabilityZoneList
 * //         { // StandbyVolumeAvailabilityZone
 * //           AvailabilityZone: "STRING_VALUE",
 * //           AvailabilityZoneId: "STRING_VALUE",
 * //         },
 * //       ],
 * //     },
 * //     TargetMultiAvailabilityZoneConfiguration: {
 * //       ConfigurationType: "multi-az-1",
 * //       StandbyAvailabilityZones: [
 * //         {
 * //           AvailabilityZone: "STRING_VALUE",
 * //           AvailabilityZoneId: "STRING_VALUE",
 * //         },
 * //       ],
 * //     },
 * //     TargetTrimOnAttach: "enabled" || "disabled",
 * //     OriginalTrimOnAttach: "enabled" || "disabled",
 * //   },
 * // };
 *
 * ```
 *
 * @param ModifyVolumeCommandInput - {@link ModifyVolumeCommandInput}
 * @returns {@link ModifyVolumeCommandOutput}
 * @see {@link ModifyVolumeCommandInput} for command's `input` shape.
 * @see {@link ModifyVolumeCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To change the TRIM setting of a volume
 * ```javascript
 * // This example changes the TrimOnAttach setting of the volume ``vol-1234567890abcdef0`` to ``disabled``. The new setting applies the next time the volume is attached to an instance.
 * const input = {
 *   TrimOnAttach: "disabled",
 *   VolumeId: "vol-1234567890abcdef0"
 * };
 * const command = new ModifyVolumeCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   VolumeModification: {
 *     ModificationState: "modifying",
 *     OriginalIops: 3000,
 *     OriginalMultiAttachEnabled: false,
 *     OriginalSize: 100,
 *     OriginalThroughput: 125,
 *     OriginalTrimOnAttach: "enabled",
 *     OriginalVolumeType: "gp3a",
 *     Progress: 0,
 *     StartTime: "2026-11-23T20:15:10.000Z",
 *     TargetIops: 3000,
 *     TargetMultiAttachEnabled: false,
 *     TargetSize: 100,
 *     TargetThroughput: 125,
 *     TargetTrimOnAttach: "disabled",
 *     TargetVolumeType: "gp3a",
 *     VolumeId: "vol-1234567890abcdef0"
 *   }
 * }
 * *\/
 * ```
 *
 * @example To move the standby replica of a Multi-AZ volume to a different Availability Zone
 * ```javascript
 * // This example moves the standby replica of the Multi-AZ volume ``vol-1234567890abcdef0`` from the Availability Zone ``us-east-1b`` to the Availability Zone ``us-east-1c``.
 * const input = {
 *   MultiAvailabilityZoneConfiguration: {
 *     StandbyAvailabilityZones: [
 *       {
 *         AvailabilityZone: "us-east-1c"
 *       }
 *     ]
 *   },
 *   VolumeId: "vol-1234567890abcdef0"
 * };
 * const command = new ModifyVolumeCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   VolumeModification: {
 *     ModificationState: "modifying",
 *     OriginalIops: 3000,
 *     OriginalMultiAttachEnabled: false,
 *     OriginalMultiAvailabilityZoneConfiguration: {
 *       ConfigurationType: "multi-az-1",
 *       StandbyAvailabilityZones: [
 *         {
 *           AvailabilityZone: "us-east-1b",
 *           AvailabilityZoneId: "use1-az2"
 *         }
 *       ]
 *     },
 *     OriginalSize: 100,
 *     OriginalThroughput: 125,
 *     OriginalVolumeType: "gp3",
 *     Progress: 0,
 *     StartTime: "2026-11-11T20:15:10.000Z",
 *     TargetIops: 3000,
 *     TargetMultiAttachEnabled: false,
 *     TargetMultiAvailabilityZoneConfiguration: {
 *       ConfigurationType: "multi-az-1",
 *       StandbyAvailabilityZones: [
 *         {
 *           AvailabilityZone: "us-east-1c",
 *           AvailabilityZoneId: "use1-az4"
 *         }
 *       ]
 *     },
 *     TargetSize: 100,
 *     TargetThroughput: 125,
 *     TargetVolumeType: "gp3",
 *     VolumeId: "vol-1234567890abcdef0"
 *   }
 * }
 * *\/
 * ```
 *
 * @example To move the standby replica of a Multi-AZ volume that is attached in its standby Availability Zone
 * ```javascript
 * // This example moves the standby replica of the Multi-AZ volume ``vol-1234567890abcdef0`` to the Availability Zone with the ID ``use1-az4``. Because the volume is attached to an instance in its current standby Availability Zone, the example force-detaches the volume from that instance as part of the move.
 * const input = {
 *   MultiAvailabilityZoneConfiguration: {
 *     ForceDetachStandby: true,
 *     StandbyAvailabilityZones: [
 *       {
 *         AvailabilityZoneId: "use1-az4"
 *       }
 *     ]
 *   },
 *   VolumeId: "vol-1234567890abcdef0"
 * };
 * const command = new ModifyVolumeCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   VolumeModification: {
 *     ModificationState: "modifying",
 *     OriginalIops: 3000,
 *     OriginalMultiAttachEnabled: false,
 *     OriginalMultiAvailabilityZoneConfiguration: {
 *       ConfigurationType: "multi-az-1",
 *       StandbyAvailabilityZones: [
 *         {
 *           AvailabilityZone: "us-east-1b",
 *           AvailabilityZoneId: "use1-az2"
 *         }
 *       ]
 *     },
 *     OriginalSize: 100,
 *     OriginalThroughput: 125,
 *     OriginalVolumeType: "gp3",
 *     Progress: 0,
 *     StartTime: "2026-11-11T20:15:10.000Z",
 *     TargetIops: 3000,
 *     TargetMultiAttachEnabled: false,
 *     TargetMultiAvailabilityZoneConfiguration: {
 *       ConfigurationType: "multi-az-1",
 *       StandbyAvailabilityZones: [
 *         {
 *           AvailabilityZone: "us-east-1c",
 *           AvailabilityZoneId: "use1-az4"
 *         }
 *       ]
 *     },
 *     TargetSize: 100,
 *     TargetThroughput: 125,
 *     TargetVolumeType: "gp3",
 *     VolumeId: "vol-1234567890abcdef0"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ModifyVolumeCommand extends command<ModifyVolumeCommandInput, ModifyVolumeCommandOutput>(
  _ep0,
  _mw0,
  "ModifyVolume",
  ModifyVolume$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ModifyVolumeRequest;
      output: ModifyVolumeResult;
    };
    sdk: {
      input: ModifyVolumeCommandInput;
      output: ModifyVolumeCommandOutput;
    };
  };
}
