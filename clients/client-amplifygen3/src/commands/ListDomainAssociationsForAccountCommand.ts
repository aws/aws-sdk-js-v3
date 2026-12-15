// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  ListDomainAssociationsForAccountRequest,
  ListDomainAssociationsForAccountResponse,
} from "../models/models_0";
import { ListDomainAssociationsForAccount$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListDomainAssociationsForAccountCommand}.
 */
export interface ListDomainAssociationsForAccountCommandInput extends ListDomainAssociationsForAccountRequest {}
/**
 * @public
 *
 * The output of {@link ListDomainAssociationsForAccountCommand}.
 */
export interface ListDomainAssociationsForAccountCommandOutput extends ListDomainAssociationsForAccountResponse, __MetadataBearer {}

/**
 * <p>Returns a list of the domain associations for all Gen 3 apps in the account.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, ListDomainAssociationsForAccountCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, ListDomainAssociationsForAccountCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // ListDomainAssociationsForAccountRequest
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListDomainAssociationsForAccountCommand(input);
 * const response = await client.send(command);
 * // { // ListDomainAssociationsForAccountResponse
 * //   DomainAssociations: [ // DomainAssociationAccountSummaryList // required
 * //     { // DomainAssociationAccountSummary
 * //       DomainName: "STRING_VALUE", // required
 * //       AppName: "STRING_VALUE", // required
 * //       DomainStatus: "CREATING" || "PENDING_CERTIFICATE_VALIDATION" || "PENDING_OWNERSHIP_VALIDATION" || "PENDING_DNS_VALIDATION" || "PENDING_NS_DELEGATION" || "PROVISIONING" || "ACTIVE" || "UPDATING" || "DELETING" || "CREATE_FAILED" || "UPDATE_FAILED" || "DELETE_FAILED", // required
 * //       Routing: { // Routing Union: only one key present
 * //         alias: { // AliasRouting
 * //           AliasArn: "STRING_VALUE", // required
 * //         },
 * //         redirect: { // RedirectRouting
 * //           TargetUrl: "STRING_VALUE", // required
 * //           StatusCode: "HTTP_301" || "HTTP_302" || "HTTP_307" || "HTTP_308", // required
 * //         },
 * //       },
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListDomainAssociationsForAccountCommandInput - {@link ListDomainAssociationsForAccountCommandInput}
 * @returns {@link ListDomainAssociationsForAccountCommandOutput}
 * @see {@link ListDomainAssociationsForAccountCommandInput} for command's `input` shape.
 * @see {@link ListDomainAssociationsForAccountCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because the request rate exceeds the allowed limit.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request contains invalid parameters or is otherwise malformed.</p>
 *
 * @throws {@link AmplifyGen3ServiceException}
 * <p>Base exception class for all service exceptions from AmplifyGen3 service.</p>
 *
 *
 * @public
 */
export class ListDomainAssociationsForAccountCommand extends command<ListDomainAssociationsForAccountCommandInput, ListDomainAssociationsForAccountCommandOutput>(
  _ep0,
  _mw0,
  "ListDomainAssociationsForAccount",
  ListDomainAssociationsForAccount$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListDomainAssociationsForAccountRequest;
      output: ListDomainAssociationsForAccountResponse;
    };
    sdk: {
      input: ListDomainAssociationsForAccountCommandInput;
      output: ListDomainAssociationsForAccountCommandOutput;
    };
  };
}
