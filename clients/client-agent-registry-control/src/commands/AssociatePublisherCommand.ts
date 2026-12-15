// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AssociatePublisherRequest, AssociatePublisherResponse } from "../models/models_0";
import { AssociatePublisher$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AssociatePublisherCommand}.
 */
export interface AssociatePublisherCommandInput extends AssociatePublisherRequest {}
/**
 * @public
 *
 * The output of {@link AssociatePublisherCommand}.
 */
export interface AssociatePublisherCommandOutput extends AssociatePublisherResponse, __MetadataBearer {}

/**
 * Associates a registry record in Amazon Web Services Agent Registry with a publisher and assigns the record a public identifier under
 * the publisher's verified domain. The registry record must be `APPROVED`, and the publisher must be `ACTIVE`. A registry record supports
 * only one publisher association. The new association starts in `PENDING_APPROVAL`. A curator approves or rejects it by calling
 * `UpdatePublisherAssociationApprovalStatus`.
 *
 * The request fails with `ConflictException` in these cases:
 *
 * - The publisher isn't `ACTIVE`. Call `GetPublisher` to check its status.
 * - The registry record already has an association. To change it, call `DisassociatePublisher` first.
 * - Another registry record already uses the same public identifier. Specify a different `subdomain` or different `categories`.
 *
 * To retry safely, repeat the request with the same `clientToken`. A retry returns the original association instead of failing.
 *
 * If the publisher has reached its association quota, the request fails with `ServiceQuotaExceededException`. You can remove an unused
 * association or request a quota increase.
 *
 * If your account doesn't own the registry record, the request fails with `AccessDeniedException`. Call the operation from the account
 * that owns the registry record.
 *
 * If a service that the request depends on is temporarily unavailable, the request fails with `DependencyException`. Retry the request.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AgentRegistryControlClient, AssociatePublisherCommand } from "@aws-sdk/client-agent-registry-control"; // ES Modules import
 * // const { AgentRegistryControlClient, AssociatePublisherCommand } = require("@aws-sdk/client-agent-registry-control"); // CommonJS import
 * // import type { AgentRegistryControlClientConfig } from "@aws-sdk/client-agent-registry-control";
 * const config = {}; // type is AgentRegistryControlClientConfig
 * const client = new AgentRegistryControlClient(config);
 * const input = { // AssociatePublisherRequest
 *   recordArn: "STRING_VALUE", // required
 *   publisherArn: "STRING_VALUE", // required
 *   subdomain: "STRING_VALUE",
 *   categories: [ // CategoryList
 *     "STRING_VALUE",
 *   ],
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new AssociatePublisherCommand(input);
 * const response = await client.send(command);
 * // { // AssociatePublisherResponse
 * //   recordArn: "STRING_VALUE", // required
 * //   publicIdentifier: "STRING_VALUE", // required
 * //   publisher: "STRING_VALUE", // required
 * //   status: "PENDING_APPROVAL" || "APPROVED" || "REJECTED" || "SUSPENDED", // required
 * //   statusReason: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param AssociatePublisherCommandInput - {@link AssociatePublisherCommandInput}
 * @returns {@link AssociatePublisherCommandOutput}
 * @see {@link AssociatePublisherCommandInput} for command's `input` shape.
 * @see {@link AssociatePublisherCommandOutput} for command's `response` shape.
 * @see {@link AgentRegistryControlClientResolvedConfig | config} for AgentRegistryControlClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The caller is not authorized to perform the requested action.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the current state of the resource.
 *
 * @throws {@link DependencyException} (server fault)
 *
 * A service that the request depends on returned an error or was unavailable. Retry the request.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The request failed due to an unexpected internal error; the caller may retry.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * The request would exceed a service quota.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied due to request throttling; the caller may retry after a delay.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request failed validation of one or more input fields.
 *
 * @throws {@link AgentRegistryControlServiceException}
 *
 * Base exception class for all service exceptions from AgentRegistryControl service.
 *
 * @public
 */
export class AssociatePublisherCommand extends command<AssociatePublisherCommandInput, AssociatePublisherCommandOutput>(
  _ep0,
  _mw0,
  "AssociatePublisher",
  AssociatePublisher$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AssociatePublisherRequest;
      output: AssociatePublisherResponse;
    };
    sdk: {
      input: AssociatePublisherCommandInput;
      output: AssociatePublisherCommandOutput;
    };
  };
}
