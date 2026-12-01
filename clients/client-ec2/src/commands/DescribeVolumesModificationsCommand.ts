// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DescribeVolumesModificationsRequest } from "../models/models_5";
import type { DescribeVolumesModificationsResult } from "../models/models_6";
import { DescribeVolumesModifications$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeVolumesModificationsCommand}.
 */
export interface DescribeVolumesModificationsCommandInput extends DescribeVolumesModificationsRequest {}
/**
 * @public
 *
 * The output of {@link DescribeVolumesModificationsCommand}.
 */
export interface DescribeVolumesModificationsCommandOutput extends DescribeVolumesModificationsResult, __MetadataBearer {}

/**
 * <p>Describes the most recent volume modification request for the specified EBS volumes.</p>
 *          <p>For more information, see <a href="https://docs.aws.amazon.com/ebs/latest/userguide/monitoring-volume-modifications.html">
 *       Monitor the progress of volume modifications</a> in the <i>Amazon EBS User Guide</i>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DescribeVolumesModificationsCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DescribeVolumesModificationsCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DescribeVolumesModificationsRequest
 *   DryRun: true || false,
 *   VolumeIds: [ // VolumeIdStringList
 *     "STRING_VALUE",
 *   ],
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
 *   IncludeManagedResources: true || false,
 * };
 * const command = new DescribeVolumesModificationsCommand(input);
 * const response = await client.send(command);
 * // { // DescribeVolumesModificationsResult
 * //   NextToken: "STRING_VALUE",
 * //   VolumesModifications: [ // VolumeModificationList
 * //     { // VolumeModification
 * //       VolumeId: "STRING_VALUE",
 * //       ModificationState: "modifying" || "optimizing" || "completed" || "failed",
 * //       StatusMessage: "STRING_VALUE",
 * //       TargetSize: Number("int"),
 * //       TargetIops: Number("int"),
 * //       TargetVolumeType: "standard" || "io1" || "io2" || "gp2" || "sc1" || "st1" || "gp3" || "gp3a" || "io2a",
 * //       TargetThroughput: Number("int"),
 * //       TargetMultiAttachEnabled: true || false,
 * //       OriginalSize: Number("int"),
 * //       OriginalIops: Number("int"),
 * //       OriginalVolumeType: "standard" || "io1" || "io2" || "gp2" || "sc1" || "st1" || "gp3" || "gp3a" || "io2a",
 * //       OriginalThroughput: Number("int"),
 * //       OriginalMultiAttachEnabled: true || false,
 * //       Progress: Number("long"),
 * //       StartTime: new Date("TIMESTAMP"),
 * //       EndTime: new Date("TIMESTAMP"),
 * //       Operator: { // OperatorResponse
 * //         Managed: true || false,
 * //         Principal: "STRING_VALUE",
 * //         HiddenByDefault: true || false,
 * //       },
 * //       OriginalMultiAvailabilityZoneConfiguration: { // MultiAvailabilityZoneVolumeConfiguration
 * //         ConfigurationType: "multi-az-1",
 * //         StandbyAvailabilityZones: [ // StandbyVolumeAvailabilityZoneList
 * //           { // StandbyVolumeAvailabilityZone
 * //             AvailabilityZone: "STRING_VALUE",
 * //             AvailabilityZoneId: "STRING_VALUE",
 * //           },
 * //         ],
 * //       },
 * //       TargetMultiAvailabilityZoneConfiguration: {
 * //         ConfigurationType: "multi-az-1",
 * //         StandbyAvailabilityZones: [
 * //           {
 * //             AvailabilityZone: "STRING_VALUE",
 * //             AvailabilityZoneId: "STRING_VALUE",
 * //           },
 * //         ],
 * //       },
 * //       TargetTrimOnAttach: "enabled" || "disabled",
 * //       OriginalTrimOnAttach: "enabled" || "disabled",
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param DescribeVolumesModificationsCommandInput - {@link DescribeVolumesModificationsCommandInput}
 * @returns {@link DescribeVolumesModificationsCommandOutput}
 * @see {@link DescribeVolumesModificationsCommandInput} for command's `input` shape.
 * @see {@link DescribeVolumesModificationsCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To describe a modification of the TRIM setting of a volume
 * ```javascript
 * // This example describes the modification that changed the TrimOnAttach setting of the volume ``vol-1234567890abcdef0`` from ``enabled`` to ``disabled``.
 * const input = {
 *   VolumeIds: [
 *     "vol-1234567890abcdef0"
 *   ]
 * };
 * const command = new DescribeVolumesModificationsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   VolumesModifications: [
 *     {
 *       EndTime: "2026-11-23T20:16:37.000Z",
 *       ModificationState: "completed",
 *       OriginalIops: 3000,
 *       OriginalMultiAttachEnabled: false,
 *       OriginalSize: 100,
 *       OriginalThroughput: 125,
 *       OriginalTrimOnAttach: "enabled",
 *       OriginalVolumeType: "gp3a",
 *       Progress: 100,
 *       StartTime: "2026-11-23T20:15:10.000Z",
 *       TargetIops: 3000,
 *       TargetMultiAttachEnabled: false,
 *       TargetSize: 100,
 *       TargetThroughput: 125,
 *       TargetTrimOnAttach: "disabled",
 *       TargetVolumeType: "gp3a",
 *       VolumeId: "vol-1234567890abcdef0"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @example To describe a modification of a Multi-AZ volume
 * ```javascript
 * // This example describes the modification that moved the standby replica of the Multi-AZ volume ``vol-1234567890abcdef0`` from the Availability Zone ``us-east-1b`` to the Availability Zone ``us-east-1c``.
 * const input = {
 *   VolumeIds: [
 *     "vol-1234567890abcdef0"
 *   ]
 * };
 * const command = new DescribeVolumesModificationsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   VolumesModifications: [
 *     {
 *       EndTime: "2026-11-11T20:42:37.000Z",
 *       ModificationState: "completed",
 *       OriginalIops: 3000,
 *       OriginalMultiAttachEnabled: false,
 *       OriginalMultiAvailabilityZoneConfiguration: {
 *         ConfigurationType: "multi-az-1",
 *         StandbyAvailabilityZones: [
 *           {
 *             AvailabilityZone: "us-east-1b",
 *             AvailabilityZoneId: "use1-az2"
 *           }
 *         ]
 *       },
 *       OriginalSize: 100,
 *       OriginalThroughput: 125,
 *       OriginalVolumeType: "gp3",
 *       Progress: 100,
 *       StartTime: "2026-11-11T20:15:10.000Z",
 *       TargetIops: 3000,
 *       TargetMultiAttachEnabled: false,
 *       TargetMultiAvailabilityZoneConfiguration: {
 *         ConfigurationType: "multi-az-1",
 *         StandbyAvailabilityZones: [
 *           {
 *             AvailabilityZone: "us-east-1c",
 *             AvailabilityZoneId: "use1-az4"
 *           }
 *         ]
 *       },
 *       TargetSize: 100,
 *       TargetThroughput: 125,
 *       TargetVolumeType: "gp3",
 *       VolumeId: "vol-1234567890abcdef0"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DescribeVolumesModificationsCommand extends command<DescribeVolumesModificationsCommandInput, DescribeVolumesModificationsCommandOutput>(
  _ep0,
  _mw0,
  "DescribeVolumesModifications",
  DescribeVolumesModifications$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeVolumesModificationsRequest;
      output: DescribeVolumesModificationsResult;
    };
    sdk: {
      input: DescribeVolumesModificationsCommandInput;
      output: DescribeVolumesModificationsCommandOutput;
    };
  };
}
