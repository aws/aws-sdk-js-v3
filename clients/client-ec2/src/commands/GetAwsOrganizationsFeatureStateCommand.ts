// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAwsOrganizationsFeatureStateRequest, GetAwsOrganizationsFeatureStateResult } from "../models/models_6";
import { GetAwsOrganizationsFeatureState$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAwsOrganizationsFeatureStateCommand}.
 */
export interface GetAwsOrganizationsFeatureStateCommandInput extends GetAwsOrganizationsFeatureStateRequest {}
/**
 * @public
 *
 * The output of {@link GetAwsOrganizationsFeatureStateCommand}.
 */
export interface GetAwsOrganizationsFeatureStateCommandOutput extends GetAwsOrganizationsFeatureStateResult, __MetadataBearer {}

/**
 * <p>Gets the state of the specified feature of the Amazon EC2 integration with Amazon Web Services Organizations
 *       for your organization in the specified Amazon Web Services Region. Call this operation from the management
 *       account or the delegated administrator for Amazon EC2.</p>
 *          <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-organizations-enable.html#ec2-organizations-manage-features">Manage image organization path stamping</a> in the
 *         <i>Amazon EC2 User Guide</i>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, GetAwsOrganizationsFeatureStateCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, GetAwsOrganizationsFeatureStateCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // GetAwsOrganizationsFeatureStateRequest
 *   Feature: "image-organization-path-stamping", // required
 *   DryRun: true || false,
 * };
 * const command = new GetAwsOrganizationsFeatureStateCommand(input);
 * const response = await client.send(command);
 * // { // GetAwsOrganizationsFeatureStateResult
 * //   Feature: "image-organization-path-stamping",
 * //   State: "enabled" || "disabled",
 * // };
 *
 * ```
 *
 * @param GetAwsOrganizationsFeatureStateCommandInput - {@link GetAwsOrganizationsFeatureStateCommandInput}
 * @returns {@link GetAwsOrganizationsFeatureStateCommandOutput}
 * @see {@link GetAwsOrganizationsFeatureStateCommandInput} for command's `input` shape.
 * @see {@link GetAwsOrganizationsFeatureStateCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To check the state of a feature of the EC2 integration with AWS Organizations
 * ```javascript
 * // This example checks whether image organization path stamping is enabled for the organization in the current Region.
 * const input = {
 *   Feature: "image-organization-path-stamping"
 * };
 * const command = new GetAwsOrganizationsFeatureStateCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Feature: "image-organization-path-stamping",
 *   State: "enabled"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetAwsOrganizationsFeatureStateCommand extends command<GetAwsOrganizationsFeatureStateCommandInput, GetAwsOrganizationsFeatureStateCommandOutput>(
  _ep0,
  _mw0,
  "GetAwsOrganizationsFeatureState",
  GetAwsOrganizationsFeatureState$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAwsOrganizationsFeatureStateRequest;
      output: GetAwsOrganizationsFeatureStateResult;
    };
    sdk: {
      input: GetAwsOrganizationsFeatureStateCommandInput;
      output: GetAwsOrganizationsFeatureStateCommandOutput;
    };
  };
}
