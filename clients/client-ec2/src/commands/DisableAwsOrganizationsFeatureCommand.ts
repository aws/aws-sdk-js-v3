// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DisableAwsOrganizationsFeatureRequest, DisableAwsOrganizationsFeatureResult } from "../models/models_6";
import { DisableAwsOrganizationsFeature$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DisableAwsOrganizationsFeatureCommand}.
 */
export interface DisableAwsOrganizationsFeatureCommandInput extends DisableAwsOrganizationsFeatureRequest {}
/**
 * @public
 *
 * The output of {@link DisableAwsOrganizationsFeatureCommand}.
 */
export interface DisableAwsOrganizationsFeatureCommandOutput extends DisableAwsOrganizationsFeatureResult, __MetadataBearer {}

/**
 * <p>Disables the specified feature of the Amazon EC2 integration with Amazon Web Services Organizations for your
 *       organization in the specified Amazon Web Services Region. Call this operation from the management account
 *       or the delegated administrator for Amazon EC2.</p>
 *          <p>Disabling image organization path stamping stops Amazon EC2 from recording the organization
 *       path on new AMIs. AMIs that already have an organization path keep it.</p>
 *          <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-organizations-enable.html#ec2-organizations-manage-features">Manage image organization path stamping</a> in the
 *         <i>Amazon EC2 User Guide</i>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DisableAwsOrganizationsFeatureCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DisableAwsOrganizationsFeatureCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DisableAwsOrganizationsFeatureRequest
 *   Feature: "image-organization-path-stamping", // required
 *   DryRun: true || false,
 * };
 * const command = new DisableAwsOrganizationsFeatureCommand(input);
 * const response = await client.send(command);
 * // { // DisableAwsOrganizationsFeatureResult
 * //   Return: true || false,
 * // };
 *
 * ```
 *
 * @param DisableAwsOrganizationsFeatureCommandInput - {@link DisableAwsOrganizationsFeatureCommandInput}
 * @returns {@link DisableAwsOrganizationsFeatureCommandOutput}
 * @see {@link DisableAwsOrganizationsFeatureCommandInput} for command's `input` shape.
 * @see {@link DisableAwsOrganizationsFeatureCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To disable a feature of the EC2 integration with AWS Organizations
 * ```javascript
 * // This example disables image organization path stamping for the organization in the current Region.
 * const input = {
 *   Feature: "image-organization-path-stamping"
 * };
 * const command = new DisableAwsOrganizationsFeatureCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Return: true
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DisableAwsOrganizationsFeatureCommand extends command<DisableAwsOrganizationsFeatureCommandInput, DisableAwsOrganizationsFeatureCommandOutput>(
  _ep0,
  _mw0,
  "DisableAwsOrganizationsFeature",
  DisableAwsOrganizationsFeature$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DisableAwsOrganizationsFeatureRequest;
      output: DisableAwsOrganizationsFeatureResult;
    };
    sdk: {
      input: DisableAwsOrganizationsFeatureCommandInput;
      output: DisableAwsOrganizationsFeatureCommandOutput;
    };
  };
}
