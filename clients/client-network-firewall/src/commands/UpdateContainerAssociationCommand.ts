// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateContainerAssociationRequest, UpdateContainerAssociationResponse } from "../models/models_0";
import { UpdateContainerAssociation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateContainerAssociationCommand}.
 */
export interface UpdateContainerAssociationCommandInput extends UpdateContainerAssociationRequest {}
/**
 * @public
 *
 * The output of {@link UpdateContainerAssociationCommand}.
 */
export interface UpdateContainerAssociationCommandOutput extends UpdateContainerAssociationResponse, __MetadataBearer {}

/**
 * <p>Updates the monitoring configurations and description of a container association. You can't change the container
 *       type after creation. Provide an update token to enable optimistic concurrency control.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkFirewallClient, UpdateContainerAssociationCommand } from "@aws-sdk/client-network-firewall"; // ES Modules import
 * // const { NetworkFirewallClient, UpdateContainerAssociationCommand } = require("@aws-sdk/client-network-firewall"); // CommonJS import
 * // import type { NetworkFirewallClientConfig } from "@aws-sdk/client-network-firewall";
 * const config = {}; // type is NetworkFirewallClientConfig
 * const client = new NetworkFirewallClient(config);
 * const input = { // UpdateContainerAssociationRequest
 *   ContainerAssociationName: "STRING_VALUE",
 *   ContainerAssociationArn: "STRING_VALUE",
 *   Description: "STRING_VALUE",
 *   Type: "ECS" || "EKS", // required
 *   ContainerMonitoringConfigurations: [ // ContainerMonitoringConfigurations // required
 *     { // ContainerMonitoringConfiguration
 *       ClusterArn: "STRING_VALUE", // required
 *       AttributeFilters: [ // ContainerAttributes
 *         { // ContainerAttribute
 *           Key: "STRING_VALUE", // required
 *           Value: "STRING_VALUE", // required
 *         },
 *       ],
 *       AttributeFilterGroups: [ // ContainerAttributeFilterGroups
 *         { // ContainerAttributeFilterGroup
 *           AttributeFilters: [ // ContainerAttributePredicates
 *             { // ContainerAttributePredicate
 *               Key: "STRING_VALUE", // required
 *               Value: "STRING_VALUE", // required
 *               Negated: true || false,
 *             },
 *           ],
 *         },
 *       ],
 *     },
 *   ],
 *   Tags: [ // TagList
 *     { // Tag
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE", // required
 *     },
 *   ],
 *   UpdateToken: "STRING_VALUE", // required
 * };
 * const command = new UpdateContainerAssociationCommand(input);
 * const response = await client.send(command);
 * // { // UpdateContainerAssociationResponse
 * //   ContainerAssociationName: "STRING_VALUE",
 * //   ContainerAssociationArn: "STRING_VALUE",
 * //   Description: "STRING_VALUE",
 * //   Type: "ECS" || "EKS",
 * //   ContainerMonitoringConfigurations: [ // ContainerMonitoringConfigurations
 * //     { // ContainerMonitoringConfiguration
 * //       ClusterArn: "STRING_VALUE", // required
 * //       AttributeFilters: [ // ContainerAttributes
 * //         { // ContainerAttribute
 * //           Key: "STRING_VALUE", // required
 * //           Value: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //       AttributeFilterGroups: [ // ContainerAttributeFilterGroups
 * //         { // ContainerAttributeFilterGroup
 * //           AttributeFilters: [ // ContainerAttributePredicates
 * //             { // ContainerAttributePredicate
 * //               Key: "STRING_VALUE", // required
 * //               Value: "STRING_VALUE", // required
 * //               Negated: true || false,
 * //             },
 * //           ],
 * //         },
 * //       ],
 * //     },
 * //   ],
 * //   Status: "ACTIVE" || "CREATING" || "DELETING" || "UPDATING",
 * //   Tags: [ // TagList
 * //     { // Tag
 * //       Key: "STRING_VALUE", // required
 * //       Value: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   UpdateToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param UpdateContainerAssociationCommandInput - {@link UpdateContainerAssociationCommandInput}
 * @returns {@link UpdateContainerAssociationCommandOutput}
 * @see {@link UpdateContainerAssociationCommandInput} for command's `input` shape.
 * @see {@link UpdateContainerAssociationCommandOutput} for command's `response` shape.
 * @see {@link NetworkFirewallClientResolvedConfig | config} for NetworkFirewallClient's `config` shape.
 *
 * @throws {@link InternalServerError} (server fault)
 *  <p>Your request is valid, but Network Firewall couldn't perform the operation because of a
 *          system problem. Retry your request. </p>
 *
 * @throws {@link InvalidRequestException} (client fault)
 *  <p>The operation failed because of a problem with your request. Examples include: </p>
 *          <ul>
 *             <li>
 *                <p>You specified an unsupported parameter name or value.</p>
 *             </li>
 *             <li>
 *                <p>You tried to update a property with a value that isn't among the available
 *                types.</p>
 *             </li>
 *             <li>
 *                <p>Your request references an ARN that is malformed, or corresponds to a resource
 *                that isn't valid in the context of the request.</p>
 *             </li>
 *          </ul>
 *
 * @throws {@link InvalidTokenException} (client fault)
 *  <p>The token you provided is stale or isn't valid for the operation. </p>
 *
 * @throws {@link LimitExceededException} (client fault)
 *  <p>Unable to perform the operation because doing so would violate a limit setting. </p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>Unable to locate a resource using the parameters that you provided.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>Unable to process the request due to throttling limitations.</p>
 *
 * @throws {@link NetworkFirewallServiceException}
 * <p>Base exception class for all service exceptions from NetworkFirewall service.</p>
 *
 *
 * @public
 */
export class UpdateContainerAssociationCommand extends command<UpdateContainerAssociationCommandInput, UpdateContainerAssociationCommandOutput>(
  _ep0,
  _mw0,
  "UpdateContainerAssociation",
  UpdateContainerAssociation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateContainerAssociationRequest;
      output: UpdateContainerAssociationResponse;
    };
    sdk: {
      input: UpdateContainerAssociationCommandInput;
      output: UpdateContainerAssociationCommandOutput;
    };
  };
}
