// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { EnableAwsOrganizationsFeatureRequest, EnableAwsOrganizationsFeatureResult } from "../models/models_6";
import { EnableAwsOrganizationsFeature$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link EnableAwsOrganizationsFeatureCommand}.
 */
export interface EnableAwsOrganizationsFeatureCommandInput extends EnableAwsOrganizationsFeatureRequest {}
/**
 * @public
 *
 * The output of {@link EnableAwsOrganizationsFeatureCommand}.
 */
export interface EnableAwsOrganizationsFeatureCommandOutput extends EnableAwsOrganizationsFeatureResult, __MetadataBearer {}

/**
 * <p>Enables the specified feature of the Amazon EC2 integration with Amazon Web Services Organizations for your
 *       organization in the specified Amazon Web Services Region. Feature enablement is per Region, so enable the
 *       feature in each Region where you want it to apply. Call this operation from the management
 *       account or the delegated administrator for Amazon EC2. You must first turn on the integration
 *       with <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_EnableAwsOrganizationsManagement.html">EnableAwsOrganizationsManagement</a>.</p>
 *          <p>After you enable image organization path stamping, you can see the organization path of
 *       the owning account on AMIs that accounts in your organization create in that Region.</p>
 *          <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-organizations-enable.html#ec2-organizations-manage-features">Manage image organization path stamping</a> in the
 *         <i>Amazon EC2 User Guide</i>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, EnableAwsOrganizationsFeatureCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, EnableAwsOrganizationsFeatureCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // EnableAwsOrganizationsFeatureRequest
 *   Feature: "image-organization-path-stamping", // required
 *   DryRun: true || false,
 * };
 * const command = new EnableAwsOrganizationsFeatureCommand(input);
 * const response = await client.send(command);
 * // { // EnableAwsOrganizationsFeatureResult
 * //   Return: true || false,
 * // };
 *
 * ```
 *
 * @param EnableAwsOrganizationsFeatureCommandInput - {@link EnableAwsOrganizationsFeatureCommandInput}
 * @returns {@link EnableAwsOrganizationsFeatureCommandOutput}
 * @see {@link EnableAwsOrganizationsFeatureCommandInput} for command's `input` shape.
 * @see {@link EnableAwsOrganizationsFeatureCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To enable a feature of the EC2 integration with AWS Organizations
 * ```javascript
 * // This example enables image organization path stamping for the organization in the current Region.
 * const input = {
 *   Feature: "image-organization-path-stamping"
 * };
 * const command = new EnableAwsOrganizationsFeatureCommand(input);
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
export class EnableAwsOrganizationsFeatureCommand extends command<EnableAwsOrganizationsFeatureCommandInput, EnableAwsOrganizationsFeatureCommandOutput>(
  _ep0,
  _mw0,
  "EnableAwsOrganizationsFeature",
  EnableAwsOrganizationsFeature$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: EnableAwsOrganizationsFeatureRequest;
      output: EnableAwsOrganizationsFeatureResult;
    };
    sdk: {
      input: EnableAwsOrganizationsFeatureCommandInput;
      output: EnableAwsOrganizationsFeatureCommandOutput;
    };
  };
}
