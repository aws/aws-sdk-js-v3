// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateDomainAssociationRequest, CreateDomainAssociationResponse } from "../models/models_0";
import { CreateDomainAssociation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateDomainAssociationCommand}.
 */
export interface CreateDomainAssociationCommandInput extends CreateDomainAssociationRequest {}
/**
 * @public
 *
 * The output of {@link CreateDomainAssociationCommand}.
 */
export interface CreateDomainAssociationCommandOutput extends CreateDomainAssociationResponse, __MetadataBearer {}

/**
 * <p>Creates a domain association that connects a custom domain to a Gen 3 app.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, CreateDomainAssociationCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, CreateDomainAssociationCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // CreateDomainAssociationRequest
 *   AppName: "STRING_VALUE", // required
 *   DomainName: "STRING_VALUE", // required
 *   Routing: { // Routing Union: only one key present
 *     alias: { // AliasRouting
 *       AliasArn: "STRING_VALUE", // required
 *     },
 *     redirect: { // RedirectRouting
 *       TargetUrl: "STRING_VALUE", // required
 *       StatusCode: "HTTP_301" || "HTTP_302" || "HTTP_307" || "HTTP_308", // required
 *     },
 *   },
 *   DnsManagementType: "ROUTE_53" || "MANUAL" || "NS_DELEGATION", // required
 *   Tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateDomainAssociationCommand(input);
 * const response = await client.send(command);
 * // { // CreateDomainAssociationResponse
 * //   DomainAssociationArn: "STRING_VALUE", // required
 * //   DomainStatus: "CREATING" || "PENDING_CERTIFICATE_VALIDATION" || "PENDING_OWNERSHIP_VALIDATION" || "PENDING_DNS_VALIDATION" || "PENDING_NS_DELEGATION" || "PROVISIONING" || "ACTIVE" || "UPDATING" || "DELETING" || "CREATE_FAILED" || "UPDATE_FAILED" || "DELETE_FAILED", // required
 * //   DnsRecords: [ // DnsRecordList // required
 * //     { // DnsRecord
 * //       Type: "CNAME" || "TXT" || "A" || "AAAA" || "NS", // required
 * //       Name: "STRING_VALUE", // required
 * //       Value: "STRING_VALUE", // required
 * //       Purpose: "CERTIFICATE_VALIDATION" || "OWNERSHIP_VERIFICATION" || "NAMESERVER_DELEGATION" || "DNS_VALIDATION", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param CreateDomainAssociationCommandInput - {@link CreateDomainAssociationCommandInput}
 * @returns {@link CreateDomainAssociationCommandOutput}
 * @see {@link CreateDomainAssociationCommandInput} for command's `input` shape.
 * @see {@link CreateDomainAssociationCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota for your account.</p>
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
export class CreateDomainAssociationCommand extends command<CreateDomainAssociationCommandInput, CreateDomainAssociationCommandOutput>(
  _ep0,
  _mw0,
  "CreateDomainAssociation",
  CreateDomainAssociation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateDomainAssociationRequest;
      output: CreateDomainAssociationResponse;
    };
    sdk: {
      input: CreateDomainAssociationCommandInput;
      output: CreateDomainAssociationCommandOutput;
    };
  };
}
