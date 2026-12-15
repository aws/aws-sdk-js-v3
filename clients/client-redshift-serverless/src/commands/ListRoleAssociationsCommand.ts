// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListRoleAssociationsRequest, ListRoleAssociationsResponse } from "../models/models_0";
import { ListRoleAssociations$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListRoleAssociationsCommand}.
 */
export interface ListRoleAssociationsCommandInput extends ListRoleAssociationsRequest {}
/**
 * @public
 *
 * The output of {@link ListRoleAssociationsCommand}.
 */
export interface ListRoleAssociationsCommandOutput extends ListRoleAssociationsResponse, __MetadataBearer {}

/**
 * <p>Returns the role associations on Amazon Redshift Serverless with express configuration, grouped by role type. The response isn't paginated: it contains at most five role types with up to 10 principals each.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RedshiftServerlessClient, ListRoleAssociationsCommand } from "@aws-sdk/client-redshift-serverless"; // ES Modules import
 * // const { RedshiftServerlessClient, ListRoleAssociationsCommand } = require("@aws-sdk/client-redshift-serverless"); // CommonJS import
 * // import type { RedshiftServerlessClientConfig } from "@aws-sdk/client-redshift-serverless";
 * const config = {}; // type is RedshiftServerlessClientConfig
 * const client = new RedshiftServerlessClient(config);
 * const input = { // ListRoleAssociationsRequest
 *   targetArn: "STRING_VALUE", // required
 *   roleType: "STRING_VALUE",
 * };
 * const command = new ListRoleAssociationsCommand(input);
 * const response = await client.send(command);
 * // { // ListRoleAssociationsResponse
 * //   targetArn: "STRING_VALUE",
 * //   roleAssociations: [ // RoleAssociationList // required
 * //     { // RoleAssociationEntry
 * //       roleType: "STRING_VALUE", // required
 * //       principals: [ // PrincipalOutputList // required
 * //         { // PrincipalOutput Union: only one key present
 * //           iam: { // IamPrincipalOutput
 * //             arn: "STRING_VALUE", // required
 * //             resolvedUniqueId: "STRING_VALUE",
 * //           },
 * //         },
 * //       ],
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param ListRoleAssociationsCommandInput - {@link ListRoleAssociationsCommandInput}
 * @returns {@link ListRoleAssociationsCommandOutput}
 * @see {@link ListRoleAssociationsCommandInput} for command's `input` shape.
 * @see {@link ListRoleAssociationsCommandOutput} for command's `response` shape.
 * @see {@link RedshiftServerlessClientResolvedConfig | config} for RedshiftServerlessClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p>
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
export class ListRoleAssociationsCommand extends command<ListRoleAssociationsCommandInput, ListRoleAssociationsCommandOutput>(
  _ep0,
  _mw0,
  "ListRoleAssociations",
  ListRoleAssociations$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListRoleAssociationsRequest;
      output: ListRoleAssociationsResponse;
    };
    sdk: {
      input: ListRoleAssociationsCommandInput;
      output: ListRoleAssociationsCommandOutput;
    };
  };
}
