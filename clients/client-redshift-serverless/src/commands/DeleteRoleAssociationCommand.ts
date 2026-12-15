// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteRoleAssociationRequest, DeleteRoleAssociationResponse } from "../models/models_0";
import { DeleteRoleAssociation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteRoleAssociationCommand}.
 */
export interface DeleteRoleAssociationCommandInput extends DeleteRoleAssociationRequest {}
/**
 * @public
 *
 * The output of {@link DeleteRoleAssociationCommand}.
 */
export interface DeleteRoleAssociationCommandOutput extends DeleteRoleAssociationResponse, __MetadataBearer {}

/**
 * Removes the association, if it exists, between an IAM principal and an Amazon Redshift system-defined role on Amazon Redshift
 * Serverless with express configuration. This operation is idempotent. If the association doesn't exist, the request still succeeds.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RedshiftServerlessClient, DeleteRoleAssociationCommand } from "@aws-sdk/client-redshift-serverless"; // ES Modules import
 * // const { RedshiftServerlessClient, DeleteRoleAssociationCommand } = require("@aws-sdk/client-redshift-serverless"); // CommonJS import
 * // import type { RedshiftServerlessClientConfig } from "@aws-sdk/client-redshift-serverless";
 * const config = {}; // type is RedshiftServerlessClientConfig
 * const client = new RedshiftServerlessClient(config);
 * const input = { // DeleteRoleAssociationRequest
 *   targetArn: "STRING_VALUE", // required
 *   roleType: "STRING_VALUE", // required
 *   principal: { // PrincipalInput Union: only one key present
 *     iam: { // IamPrincipalInput
 *       arn: "STRING_VALUE", // required
 *     },
 *   },
 * };
 * const command = new DeleteRoleAssociationCommand(input);
 * const response = await client.send(command);
 * // { // DeleteRoleAssociationResponse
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
 * @param DeleteRoleAssociationCommandInput - {@link DeleteRoleAssociationCommandInput}
 * @returns {@link DeleteRoleAssociationCommandOutput}
 * @see {@link DeleteRoleAssociationCommandInput} for command's `input` shape.
 * @see {@link DeleteRoleAssociationCommandOutput} for command's `response` shape.
 * @see {@link RedshiftServerlessClientResolvedConfig | config} for RedshiftServerlessClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The request processing has failed because of an unknown error, exception or failure.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The resource could not be found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The input failed to satisfy the constraints specified by an Amazon Web Services service.
 *
 * @throws {@link RedshiftServerlessServiceException}
 *
 * Base exception class for all service exceptions from RedshiftServerless service.
 *
 * @public
 */
export class DeleteRoleAssociationCommand extends command<DeleteRoleAssociationCommandInput, DeleteRoleAssociationCommandOutput>(
  _ep0,
  _mw0,
  "DeleteRoleAssociation",
  DeleteRoleAssociation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteRoleAssociationRequest;
      output: DeleteRoleAssociationResponse;
    };
    sdk: {
      input: DeleteRoleAssociationCommandInput;
      output: DeleteRoleAssociationCommandOutput;
    };
  };
}
