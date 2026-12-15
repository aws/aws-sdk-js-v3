// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AssociateCollectorInput, AssociateCollectorOutput } from "../models/models_0";
import { AssociateCollector$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AssociateCollectorCommand}.
 */
export interface AssociateCollectorCommandInput extends AssociateCollectorInput {}
/**
 * @public
 *
 * The output of {@link AssociateCollectorCommand}.
 */
export interface AssociateCollectorCommandOutput extends AssociateCollectorOutput, __MetadataBearer {}

/**
 * <p>Associates one Collector with this Environment and configures the customer role Continuum uses to authorize access to associated Collector data. The caller must have permission on the Environment and permission to pass the role. Continuum assumes the supplied role and calls GetCollectorDataAccessAuthorization on the requested Collector; only a successful authorization response permits the association. The caller does not need Collector data-access permission. The Environment retains its other Collector associations. Calling again with an existing association is safe and does not create a duplicate.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, AssociateCollectorCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, AssociateCollectorCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // AssociateCollectorInput
 *   environmentId: "STRING_VALUE", // required
 *   clientToken: "STRING_VALUE",
 *   collectorArn: "STRING_VALUE", // required
 *   collectorDataAccessRoleArn: "STRING_VALUE", // required
 * };
 * const command = new AssociateCollectorCommand(input);
 * const response = await client.send(command);
 * // { // AssociateCollectorOutput
 * //   environmentId: "STRING_VALUE", // required
 * //   environmentArn: "STRING_VALUE", // required
 * //   associatedCollector: { // AssociatedCollector
 * //     collectorId: "STRING_VALUE", // required
 * //     collectorArn: "STRING_VALUE", // required
 * //   },
 * // };
 *
 * ```
 *
 * @param AssociateCollectorCommandInput - {@link AssociateCollectorCommandInput}
 * @returns {@link AssociateCollectorCommandOutput}
 * @see {@link AssociateCollectorCommandInput} for command's `input` shape.
 * @see {@link AssociateCollectorCommandOutput} for command's `response` shape.
 * @see {@link ContinuumClientResolvedConfig | config} for ContinuumClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action. Verify that your IAM policy includes the required permissions.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource. Check the state of the resource and try again.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An unexpected error occurred on the server. Try the request again.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The resource you requested doesn't exist. Check the identifier and try again.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request isn't valid. Check the request parameters and try again.</p>
 *
 * @throws {@link ContinuumServiceException}
 * <p>Base exception class for all service exceptions from Continuum service.</p>
 *
 *
 * @public
 */
export class AssociateCollectorCommand extends command<AssociateCollectorCommandInput, AssociateCollectorCommandOutput>(
  _ep0,
  _mw0,
  "AssociateCollector",
  AssociateCollector$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AssociateCollectorInput;
      output: AssociateCollectorOutput;
    };
    sdk: {
      input: AssociateCollectorCommandInput;
      output: AssociateCollectorCommandOutput;
    };
  };
}
