// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { RestoreDomainRequest, RestoreDomainResponse } from "../models/models_0";
import { RestoreDomain$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link RestoreDomainCommand}.
 */
export interface RestoreDomainCommandInput extends RestoreDomainRequest {}
/**
 * @public
 *
 * The output of {@link RestoreDomainCommand}.
 */
export interface RestoreDomainCommandOutput extends RestoreDomainResponse, __MetadataBearer {}

/**
 * Restores a domain that has expired, or was deleted, before it becomes available for others to register. The cost of restoring your
 * domain is billed to your Amazon Web Services account.
 *
 * Not every TLD registry supports restoring domains, and the period during which a domain can be restored varies by TLD. To find out
 * whether your domain can be restored and the period during which you can restore it, see [Domains that you can register with Amazon
 * Route 53](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html) in the *Amazon Route 53 Developer Guide*.
 *
 * > **Important:** Restoring a domain typically costs more, and sometimes much more, than registering or renewing a domain. To get the
 * > restoration price for a domain before you restore it, use
 * > [GetDomainPrices](https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetDomainPrices.html).
 *
 * Restoration is asynchronous. The response includes an operation ID that you can use with
 * [GetOperationDetail](https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html) to track the progress
 * of the request. When the restoration succeeds, the domain reappears in the response to
 * [ListDomains](https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ListDomains.html).
 *
 * For more information, see [Restoring an expired or deleted
 * domain](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/domain-restore-expired.html) in the *Amazon Route 53 Developer
 * Guide*.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { Route53DomainsClient, RestoreDomainCommand } from "@aws-sdk/client-route-53-domains"; // ES Modules import
 * // const { Route53DomainsClient, RestoreDomainCommand } = require("@aws-sdk/client-route-53-domains"); // CommonJS import
 * // import type { Route53DomainsClientConfig } from "@aws-sdk/client-route-53-domains";
 * const config = {}; // type is Route53DomainsClientConfig
 * const client = new Route53DomainsClient(config);
 * const input = { // RestoreDomainRequest
 *   DomainName: "STRING_VALUE", // required
 *   Consent: { // Consent
 *     MaxPrice: Number("double"), // required
 *     Currency: "STRING_VALUE", // required
 *   },
 * };
 * const command = new RestoreDomainCommand(input);
 * const response = await client.send(command);
 * // { // RestoreDomainResponse
 * //   OperationId: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param RestoreDomainCommandInput - {@link RestoreDomainCommandInput}
 * @returns {@link RestoreDomainCommandOutput}
 * @see {@link RestoreDomainCommandInput} for command's `input` shape.
 * @see {@link RestoreDomainCommandOutput} for command's `response` shape.
 * @see {@link Route53DomainsClientResolvedConfig | config} for Route53DomainsClient's `config` shape.
 *
 * @throws {@link DuplicateRequest} (client fault)
 *
 * The request is already in progress for the domain.
 *
 * @throws {@link InvalidInput} (client fault)
 *
 * The requested item is not acceptable. For example, for APIs that accept a domain name, the request might specify a domain name that
 * doesn't belong to the account that submitted the request. For `AcceptDomainTransferFromAnotherAwsAccount`, the password might be
 * invalid.
 *
 * @throws {@link OperationLimitExceeded} (client fault)
 *
 * The number of operations or jobs running exceeded the allowed threshold for the account.
 *
 * @throws {@link UnsupportedTLD} (client fault)
 *
 * Amazon Route 53 does not support this top-level domain (TLD).
 *
 * @throws {@link Route53DomainsServiceException}
 *
 * Base exception class for all service exceptions from Route53Domains service.
 *
 * @public
 */
export class RestoreDomainCommand extends command<RestoreDomainCommandInput, RestoreDomainCommandOutput>(
  _ep0,
  _mw0,
  "RestoreDomain",
  RestoreDomain$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RestoreDomainRequest;
      output: RestoreDomainResponse;
    };
    sdk: {
      input: RestoreDomainCommandInput;
      output: RestoreDomainCommandOutput;
    };
  };
}
