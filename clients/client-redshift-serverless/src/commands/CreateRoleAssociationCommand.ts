// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateRoleAssociationRequest, CreateRoleAssociationResponse } from "../models/models_0";
import { CreateRoleAssociation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateRoleAssociationCommand}.
 */
export interface CreateRoleAssociationCommandInput extends CreateRoleAssociationRequest {}
/**
 * @public
 *
 * The output of {@link CreateRoleAssociationCommand}.
 */
export interface CreateRoleAssociationCommandOutput extends CreateRoleAssociationResponse, __MetadataBearer {}

/**
 * <p>Associates an IAM principal with an Amazon Redshift system-defined role on Amazon Redshift Serverless with express configuration. When the principal connects to the regional endpoint, its database user gets the associated system-defined role for monitoring, operational, or administrative tasks. A role association doesn't give access to your data. You must also have separate permissions to obtain credentials and connect to the regional endpoint. To associate multiple principals or role types, submit a separate request for each association. You can associate up to 10 principals with each role type.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RedshiftServerlessClient, CreateRoleAssociationCommand } from "@aws-sdk/client-redshift-serverless"; // ES Modules import
 * // const { RedshiftServerlessClient, CreateRoleAssociationCommand } = require("@aws-sdk/client-redshift-serverless"); // CommonJS import
 * // import type { RedshiftServerlessClientConfig } from "@aws-sdk/client-redshift-serverless";
 * const config = {}; // type is RedshiftServerlessClientConfig
 * const client = new RedshiftServerlessClient(config);
 * const input = { // CreateRoleAssociationRequest
 *   targetArn: "STRING_VALUE", // required
 *   roleType: "STRING_VALUE", // required
 *   principal: { // PrincipalInput Union: only one key present
 *     iam: { // IamPrincipalInput
 *       arn: "STRING_VALUE", // required
 *     },
 *   },
 * };
 * const command = new CreateRoleAssociationCommand(input);
 * const response = await client.send(command);
 * // { // CreateRoleAssociationResponse
 * //   targetArn: "STRING_VALUE",
 * //   roleType: "STRING_VALUE",
 * //   principal: { // PrincipalOutput Union: only one key present
 * //     iam: { // IamPrincipalOutput
 * //       arn: "STRING_VALUE", // required
 * //       resolvedUniqueId: "STRING_VALUE",
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateRoleAssociationCommandInput - {@link CreateRoleAssociationCommandInput}
 * @returns {@link CreateRoleAssociationCommandOutput}
 * @see {@link CreateRoleAssociationCommandInput} for command's `input` shape.
 * @see {@link CreateRoleAssociationCommandOutput} for command's `response` shape.
 * @see {@link RedshiftServerlessClientResolvedConfig | config} for RedshiftServerlessClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The submitted action has conflicts.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request processing has failed because of an unknown error, exception or failure.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The resource could not be found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input failed to satisfy the constraints specified by an Amazon Web Services service.</p>
 *
 * @throws {@link RedshiftServerlessServiceException}
 * <p>Base exception class for all service exceptions from RedshiftServerless service.</p>
 *
 *
 * @public
 */
export class CreateRoleAssociationCommand extends command<CreateRoleAssociationCommandInput, CreateRoleAssociationCommandOutput>(
  _ep0,
  _mw0,
  "CreateRoleAssociation",
  CreateRoleAssociation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateRoleAssociationRequest;
      output: CreateRoleAssociationResponse;
    };
    sdk: {
      input: CreateRoleAssociationCommandInput;
      output: CreateRoleAssociationCommandOutput;
    };
  };
}
