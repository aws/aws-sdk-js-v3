// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DisableAwsOrganizationsManagementRequest,
  DisableAwsOrganizationsManagementResult,
} from "../models/models_6";
import { DisableAwsOrganizationsManagement$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DisableAwsOrganizationsManagementCommand}.
 */
export interface DisableAwsOrganizationsManagementCommandInput extends DisableAwsOrganizationsManagementRequest {}
/**
 * @public
 *
 * The output of {@link DisableAwsOrganizationsManagementCommand}.
 */
export interface DisableAwsOrganizationsManagementCommandOutput extends DisableAwsOrganizationsManagementResult, __MetadataBearer {}

/**
 * <p>Disables the Amazon EC2 integration with Amazon Web Services Organizations for your organization in the
 *       specified Amazon Web Services Region. Call this operation from the management account. You must first
 *       disable every feature of the integration with <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DisableAwsOrganizationsFeature.html">DisableAwsOrganizationsFeature</a>. While any feature is enabled, this operation
 *       returns <code>OperationNotPermitted</code>.</p>
 *          <p>After you turn off the integration, Amazon EC2 no longer reads your organization's structure
 *       in that Region. AMIs that already have an organization path keep it.</p>
 *          <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-organizations-enable.html#ec2-organizations-disable">Turn off the integration</a> in the <i>Amazon EC2 User Guide</i>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DisableAwsOrganizationsManagementCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DisableAwsOrganizationsManagementCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DisableAwsOrganizationsManagementRequest
 *   DryRun: true || false,
 * };
 * const command = new DisableAwsOrganizationsManagementCommand(input);
 * const response = await client.send(command);
 * // { // DisableAwsOrganizationsManagementResult
 * //   Return: true || false,
 * // };
 *
 * ```
 *
 * @param DisableAwsOrganizationsManagementCommandInput - {@link DisableAwsOrganizationsManagementCommandInput}
 * @returns {@link DisableAwsOrganizationsManagementCommandOutput}
 * @see {@link DisableAwsOrganizationsManagementCommandInput} for command's `input` shape.
 * @see {@link DisableAwsOrganizationsManagementCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To turn off the EC2 integration with AWS Organizations
 * ```javascript
 * // This example turns off the Amazon EC2 integration with AWS Organizations for the organization.
 * const input = { /* empty *\/ };
 * const command = new DisableAwsOrganizationsManagementCommand(input);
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
export class DisableAwsOrganizationsManagementCommand extends command<DisableAwsOrganizationsManagementCommandInput, DisableAwsOrganizationsManagementCommandOutput>(
  _ep0,
  _mw0,
  "DisableAwsOrganizationsManagement",
  DisableAwsOrganizationsManagement$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DisableAwsOrganizationsManagementRequest;
      output: DisableAwsOrganizationsManagementResult;
    };
    sdk: {
      input: DisableAwsOrganizationsManagementCommandInput;
      output: DisableAwsOrganizationsManagementCommandOutput;
    };
  };
}
