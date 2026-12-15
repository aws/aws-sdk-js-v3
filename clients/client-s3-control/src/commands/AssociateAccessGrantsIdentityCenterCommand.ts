// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AssociateAccessGrantsIdentityCenterRequest } from "../models/models_0";
import { AssociateAccessGrantsIdentityCenter$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AssociateAccessGrantsIdentityCenterCommand}.
 */
export interface AssociateAccessGrantsIdentityCenterCommandInput extends AssociateAccessGrantsIdentityCenterRequest {}
/**
 * @public
 *
 * The output of {@link AssociateAccessGrantsIdentityCenterCommand}.
 */
export interface AssociateAccessGrantsIdentityCenterCommandOutput extends __MetadataBearer {}

/**
 * Associate your S3 Access Grants instance with an Amazon Web Services IAM Identity Center instance. IAM Identity Center instances,
 * including new ones, use the legacy experience until you turn on the [simplified experience for trusted identity
 * propagation](https://docs.aws.amazon.com/singlesignon/latest/userguide/simplified-tip-overview.html). You need this association only if
 * your instance uses the legacy experience. If your instance uses the simplified experience, or if your users sign in through IAM
 * federation, you don't need an association.
 *
 * - **Permissions**
 *
 *   You must have the `s3:AssociateAccessGrantsIdentityCenter` permission to use this operation.
 *
 * - **Additional Permissions**
 *
 *   You must also have the following permissions: `sso:CreateApplication`, `sso:PutApplicationGrant`, and
 *   `sso:PutApplicationAuthenticationMethod`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { S3ControlClient, AssociateAccessGrantsIdentityCenterCommand } from "@aws-sdk/client-s3-control"; // ES Modules import
 * // const { S3ControlClient, AssociateAccessGrantsIdentityCenterCommand } = require("@aws-sdk/client-s3-control"); // CommonJS import
 * // import type { S3ControlClientConfig } from "@aws-sdk/client-s3-control";
 * const config = {}; // type is S3ControlClientConfig
 * const client = new S3ControlClient(config);
 * const input = { // AssociateAccessGrantsIdentityCenterRequest
 *   AccountId: "STRING_VALUE",
 *   IdentityCenterArn: "STRING_VALUE", // required
 * };
 * const command = new AssociateAccessGrantsIdentityCenterCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param AssociateAccessGrantsIdentityCenterCommandInput - {@link AssociateAccessGrantsIdentityCenterCommandInput}
 * @returns {@link AssociateAccessGrantsIdentityCenterCommandOutput}
 * @see {@link AssociateAccessGrantsIdentityCenterCommandInput} for command's `input` shape.
 * @see {@link AssociateAccessGrantsIdentityCenterCommandOutput} for command's `response` shape.
 * @see {@link S3ControlClientResolvedConfig | config} for S3ControlClient's `config` shape.
 *
 * @throws {@link S3ControlServiceException}
 *
 * Base exception class for all service exceptions from S3Control service.
 *
 * @public
 */
export class AssociateAccessGrantsIdentityCenterCommand extends command<AssociateAccessGrantsIdentityCenterCommandInput, AssociateAccessGrantsIdentityCenterCommandOutput>(
  _ep0,
  _mw0,
  "AssociateAccessGrantsIdentityCenter",
  AssociateAccessGrantsIdentityCenter$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AssociateAccessGrantsIdentityCenterRequest;
      output: {};
    };
    sdk: {
      input: AssociateAccessGrantsIdentityCenterCommandInput;
      output: AssociateAccessGrantsIdentityCenterCommandOutput;
    };
  };
}
