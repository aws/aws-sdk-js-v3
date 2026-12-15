// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  EnableAwsOrganizationsManagementRequest,
  EnableAwsOrganizationsManagementResult,
} from "../models/models_6";
import { EnableAwsOrganizationsManagement$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link EnableAwsOrganizationsManagementCommand}.
 */
export interface EnableAwsOrganizationsManagementCommandInput extends EnableAwsOrganizationsManagementRequest {}
/**
 * @public
 *
 * The output of {@link EnableAwsOrganizationsManagementCommand}.
 */
export interface EnableAwsOrganizationsManagementCommandOutput extends EnableAwsOrganizationsManagementResult, __MetadataBearer {}

/**
 * Enables the Amazon EC2 integration with Amazon Web Services Organizations for your organization in the specified Amazon Web Services
 * Region. Call this operation from the management account, after you enable trusted access for the service principal
 * `organizations.ec2.amazonaws.com` in Amazon Web Services Organizations.
 *
 * This operation creates the service-linked role `AWSServiceRoleForEC2Organizations` in the management account if it doesn't exist yet.
 * No feature is enabled by default. To enable image organization path stamping in the same call, pass `image-organization-path-stamping`
 * in the `Features` parameter.
 *
 * For more information, see [Set up the Amazon EC2 integration with Amazon Web Services
 * Organizations](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-organizations-enable.html) in the *Amazon EC2 User Guide*.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, EnableAwsOrganizationsManagementCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, EnableAwsOrganizationsManagementCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // EnableAwsOrganizationsManagementRequest
 *   DryRun: true || false,
 *   Features: [ // AwsOrganizationsFeatureList
 *     "image-organization-path-stamping",
 *   ],
 * };
 * const command = new EnableAwsOrganizationsManagementCommand(input);
 * const response = await client.send(command);
 * // { // EnableAwsOrganizationsManagementResult
 * //   Return: true || false,
 * // };
 *
 * ```
 *
 * @param EnableAwsOrganizationsManagementCommandInput - {@link EnableAwsOrganizationsManagementCommandInput}
 * @returns {@link EnableAwsOrganizationsManagementCommandOutput}
 * @see {@link EnableAwsOrganizationsManagementCommandInput} for command's `input` shape.
 * @see {@link EnableAwsOrganizationsManagementCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 *
 * Base exception class for all service exceptions from EC2 service.
 *
 * @example To turn on the EC2 integration with AWS Organizations and enable a feature
 * ```javascript
 * // This example turns on the Amazon EC2 integration with AWS Organizations and enables image organization path stamping in the current Region in the same call.
 * const input = {
 *   Features: [
 *     "image-organization-path-stamping"
 *   ]
 * };
 * const command = new EnableAwsOrganizationsManagementCommand(input);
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
export class EnableAwsOrganizationsManagementCommand extends command<EnableAwsOrganizationsManagementCommandInput, EnableAwsOrganizationsManagementCommandOutput>(
  _ep0,
  _mw0,
  "EnableAwsOrganizationsManagement",
  EnableAwsOrganizationsManagement$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: EnableAwsOrganizationsManagementRequest;
      output: EnableAwsOrganizationsManagementResult;
    };
    sdk: {
      input: EnableAwsOrganizationsManagementCommandInput;
      output: EnableAwsOrganizationsManagementCommandOutput;
    };
  };
}
