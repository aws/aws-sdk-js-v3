// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { FailoverVolumesRequest, FailoverVolumesResult } from "../models/models_6";
import { FailoverVolumes$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link FailoverVolumesCommand}.
 */
export interface FailoverVolumesCommandInput extends FailoverVolumesRequest {}
/**
 * @public
 *
 * The output of {@link FailoverVolumesCommand}.
 */
export interface FailoverVolumesCommandOutput extends FailoverVolumesResult, __MetadataBearer {}

/**
 * <p>Initiates a failover for a single Multi-Availability Zone (Multi-AZ) EBS volume, or fails
 *       over all Multi-AZ volumes that are attached to an instance and have their active replica in the
 *       instance's Availability Zone. During a failover, EBS promotes the standby replica to the active
 *       replica. After the failover, the volume's active and standby Availability Zones are swapped.</p>
 *          <p>Specify either a <code>VolumeId</code> or an <code>InstanceId</code>:</p>
 *          <ul>
 *             <li>
 *                <p>
 *                   <code>VolumeId</code>: Fails over the specified volume.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <code>InstanceId</code>: Fails over all Multi-AZ volumes that are attached to the
 *           instance and have their active replica in the instance's Availability Zone. The following
 *           attached volumes are not failed over:</p>
 *                <ul>
 *                   <li>
 *                      <p>Volumes that are not Multi-AZ volumes.</p>
 *                   </li>
 *                   <li>
 *                      <p>Multi-AZ volumes whose standby replica is in the instance's Availability Zone.</p>
 *                   </li>
 *                </ul>
 *                <p>When you specify <code>InstanceId</code>, all of the volumes fail over together, and the
 *           failover is crash-consistent across all of the volumes. The failover is atomic: either all
 *           of the volumes fail over, or none of them do.</p>
 *             </li>
 *          </ul>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, FailoverVolumesCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, FailoverVolumesCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // FailoverVolumesRequest
 *   VolumeId: "STRING_VALUE",
 *   InstanceId: "STRING_VALUE",
 *   SourceActiveAvailabilityZone: "STRING_VALUE",
 *   SourceActiveAvailabilityZoneId: "STRING_VALUE",
 *   DryRun: true || false,
 * };
 * const command = new FailoverVolumesCommand(input);
 * const response = await client.send(command);
 * // { // FailoverVolumesResult
 * //   VolumeFailovers: [ // VolumeFailoverInfoList
 * //     { // VolumeFailoverInfo
 * //       VolumeId: "STRING_VALUE",
 * //       SourceActiveAvailabilityZone: "STRING_VALUE",
 * //       SourceActiveAvailabilityZoneId: "STRING_VALUE",
 * //       SourceStandbyAvailabilityZones: [ // FailoverAvailabilityZoneList
 * //         { // FailoverAvailabilityZone
 * //           AvailabilityZone: "STRING_VALUE",
 * //           AvailabilityZoneId: "STRING_VALUE",
 * //         },
 * //       ],
 * //       TargetActiveAvailabilityZone: "STRING_VALUE",
 * //       TargetActiveAvailabilityZoneId: "STRING_VALUE",
 * //       TargetStandbyAvailabilityZones: [
 * //         {
 * //           AvailabilityZone: "STRING_VALUE",
 * //           AvailabilityZoneId: "STRING_VALUE",
 * //         },
 * //       ],
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param FailoverVolumesCommandInput - {@link FailoverVolumesCommandInput}
 * @returns {@link FailoverVolumesCommandOutput}
 * @see {@link FailoverVolumesCommandInput} for command's `input` shape.
 * @see {@link FailoverVolumesCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @public
 */
export class FailoverVolumesCommand extends command<FailoverVolumesCommandInput, FailoverVolumesCommandOutput>(
  _ep0,
  _mw0,
  "FailoverVolumes",
  FailoverVolumes$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: FailoverVolumesRequest;
      output: FailoverVolumesResult;
    };
    sdk: {
      input: FailoverVolumesCommandInput;
      output: FailoverVolumesCommandOutput;
    };
  };
}
