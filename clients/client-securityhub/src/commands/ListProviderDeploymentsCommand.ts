// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListProviderDeploymentsRequest, ListProviderDeploymentsResponse } from "../models/models_3";
import { ListProviderDeployments$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListProviderDeploymentsCommand}.
 */
export interface ListProviderDeploymentsCommandInput extends ListProviderDeploymentsRequest {}
/**
 * @public
 *
 * The output of {@link ListProviderDeploymentsCommand}.
 */
export interface ListProviderDeploymentsCommandOutput extends ListProviderDeploymentsResponse, __MetadataBearer {}

/**
 * Returns a list of the provider deployments in your account. The results don't include deleted deployments. Only the Security Hub
 * delegated administrator account can call this operation.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SecurityHubClient, ListProviderDeploymentsCommand } from "@aws-sdk/client-securityhub"; // ES Modules import
 * // const { SecurityHubClient, ListProviderDeploymentsCommand } = require("@aws-sdk/client-securityhub"); // CommonJS import
 * // import type { SecurityHubClientConfig } from "@aws-sdk/client-securityhub";
 * const config = {}; // type is SecurityHubClientConfig
 * const client = new SecurityHubClient(config);
 * const input = { // ListProviderDeploymentsRequest
 *   TenantId: "STRING_VALUE",
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListProviderDeploymentsCommand(input);
 * const response = await client.send(command);
 * // { // ListProviderDeploymentsResponse
 * //   ProviderDeployments: [ // ProviderDeploymentSummaryList // required
 * //     { // ProviderDeploymentSummary
 * //       DeploymentId: "STRING_VALUE", // required
 * //       DeploymentArn: "STRING_VALUE", // required
 * //       TenantId: "STRING_VALUE", // required
 * //       ProductId: "STRING_VALUE", // required
 * //       CapabilityId: "STRING_VALUE", // required
 * //       CapabilityVersion: "STRING_VALUE", // required
 * //       DeploymentStatus: "CAPABILITY_PROVISIONING_IN_PROGRESS" || "CAPABILITY_PROVISIONING_COMPLETED" || "CAPABILITY_PROVISIONING_FAILED" || "PENDING_DEPLOYMENT" || "DEPLOYING" || "DEPLOY_FAILED" || "DEPLOYED" || "DELETING" || "DELETE_FAILED" || "DELETED", // required
 * //       AutoDeploymentMode: "ENABLED" || "DISABLED", // required
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       UpdatedAt: new Date("TIMESTAMP"), // required
 * //       StartedAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListProviderDeploymentsCommandInput - {@link ListProviderDeploymentsCommandInput}
 * @returns {@link ListProviderDeploymentsCommandOutput}
 * @see {@link ListProviderDeploymentsCommandInput} for command's `input` shape.
 * @see {@link ListProviderDeploymentsCommandOutput} for command's `response` shape.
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
 * @example To list the provider deployments of a provider tenant
 * ```javascript
 * // The following example lists the provider deployments of one provider tenant.
 * const input = {
 *   MaxResults: 10,
 *   TenantId: "a1b2c3d4e5f60718293a4b5c6d7e8f90"
 * };
 * const command = new ListProviderDeploymentsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   ProviderDeployments: [
 *     {
 *       AutoDeploymentMode: "DISABLED",
 *       CapabilityId: "BASE_NATIVE",
 *       CapabilityVersion: "1.0",
 *       CreatedAt: "2026-12-14T18:10:00Z",
 *       DeploymentArn: "arn:aws:securityhub:aa-example-1:111122223333:provider-deployment/0f1e2d3c4b5a69788796a5b4c3d2e1f0",
 *       DeploymentId: "0f1e2d3c4b5a69788796a5b4c3d2e1f0",
 *       DeploymentStatus: "DEPLOYED",
 *       ProductId: "prod-1234567890abc",
 *       StartedAt: "2026-12-14T18:20:00Z",
 *       TenantId: "a1b2c3d4e5f60718293a4b5c6d7e8f90",
 *       UpdatedAt: "2026-12-14T18:32:45Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListProviderDeploymentsCommand extends command<ListProviderDeploymentsCommandInput, ListProviderDeploymentsCommandOutput>(
  _ep0,
  _mw0,
  "ListProviderDeployments",
  ListProviderDeployments$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListProviderDeploymentsRequest;
      output: ListProviderDeploymentsResponse;
    };
    sdk: {
      input: ListProviderDeploymentsCommandInput;
      output: ListProviderDeploymentsCommandOutput;
    };
  };
}
