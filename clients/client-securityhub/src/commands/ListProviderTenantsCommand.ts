// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListProviderTenantsRequest, ListProviderTenantsResponse } from "../models/models_3";
import { ListProviderTenants$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListProviderTenantsCommand}.
 */
export interface ListProviderTenantsCommandInput extends ListProviderTenantsRequest {}
/**
 * @public
 *
 * The output of {@link ListProviderTenantsCommand}.
 */
export interface ListProviderTenantsCommandOutput extends ListProviderTenantsResponse, __MetadataBearer {}

/**
 * Returns a list of the provider tenants in your account. The results don't include deleted tenants. Only the Security Hub delegated
 * administrator account can call this operation.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SecurityHubClient, ListProviderTenantsCommand } from "@aws-sdk/client-securityhub"; // ES Modules import
 * // const { SecurityHubClient, ListProviderTenantsCommand } = require("@aws-sdk/client-securityhub"); // CommonJS import
 * // import type { SecurityHubClientConfig } from "@aws-sdk/client-securityhub";
 * const config = {}; // type is SecurityHubClientConfig
 * const client = new SecurityHubClient(config);
 * const input = { // ListProviderTenantsRequest
 *   ProductId: "STRING_VALUE",
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListProviderTenantsCommand(input);
 * const response = await client.send(command);
 * // { // ListProviderTenantsResponse
 * //   ProviderTenants: [ // ProviderTenantSummaryList // required
 * //     { // ProviderTenantSummary
 * //       TenantId: "STRING_VALUE", // required
 * //       TenantArn: "STRING_VALUE", // required
 * //       ProductId: "STRING_VALUE", // required
 * //       TenantStatus: "PROVIDER_PROVISIONING_IN_PROGRESS" || "PROVIDER_PROVISIONING_COMPLETED" || "PROVIDER_PROVISIONING_FAILED" || "DELETED", // required
 * //       TenantStatusReason: "STRING_VALUE",
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       UpdatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListProviderTenantsCommandInput - {@link ListProviderTenantsCommandInput}
 * @returns {@link ListProviderTenantsCommandOutput}
 * @see {@link ListProviderTenantsCommandInput} for command's `input` shape.
 * @see {@link ListProviderTenantsCommandOutput} for command's `response` shape.
 * @see {@link SecurityHubClientResolvedConfig | config} for SecurityHubClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have permission to perform the action specified in the request.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The request has failed due to an internal failure of the service.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The limit on the number of requests per second was exceeded.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request has failed validation because it's missing required fields or has invalid inputs.
 *
 * @throws {@link SecurityHubServiceException}
 *
 * Base exception class for all service exceptions from SecurityHub service.
 *
 * @example To list the provider tenants for a product
 * ```javascript
 * // The following example lists the provider tenants in the account for one product.
 * const input = {
 *   MaxResults: 10,
 *   ProductId: "prod-1234567890abc"
 * };
 * const command = new ListProviderTenantsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   ProviderTenants: [
 *     {
 *       CreatedAt: "2026-12-14T18:04:11Z",
 *       ProductId: "prod-1234567890abc",
 *       TenantArn: "arn:aws:securityhub:aa-example-1:111122223333:provider-tenant/a1b2c3d4e5f60718293a4b5c6d7e8f90",
 *       TenantId: "a1b2c3d4e5f60718293a4b5c6d7e8f90",
 *       TenantStatus: "PROVIDER_PROVISIONING_COMPLETED",
 *       UpdatedAt: "2026-12-14T18:06:30Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListProviderTenantsCommand extends command<ListProviderTenantsCommandInput, ListProviderTenantsCommandOutput>(
  _ep0,
  _mw0,
  "ListProviderTenants",
  ListProviderTenants$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListProviderTenantsRequest;
      output: ListProviderTenantsResponse;
    };
    sdk: {
      input: ListProviderTenantsCommandInput;
      output: ListProviderTenantsCommandOutput;
    };
  };
}
