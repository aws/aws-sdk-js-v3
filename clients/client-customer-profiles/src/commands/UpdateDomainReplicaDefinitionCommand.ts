// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateDomainReplicaDefinitionRequest, UpdateDomainReplicaDefinitionResponse } from "../models/models_1";
import { UpdateDomainReplicaDefinition$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateDomainReplicaDefinitionCommand}.
 */
export interface UpdateDomainReplicaDefinitionCommandInput extends UpdateDomainReplicaDefinitionRequest {}
/**
 * @public
 *
 * The output of {@link UpdateDomainReplicaDefinitionCommand}.
 */
export interface UpdateDomainReplicaDefinitionCommandOutput extends UpdateDomainReplicaDefinitionResponse, __MetadataBearer {}

/**
 * Updates the replica definition of a domain for the specified replica Region. Only `DeadLetterQueueUrl` can be updated. `Region` and
 * `KmsKey` cannot be changed.
 *
 * If the domain is associated with an Amazon Connect instance, it must be an Amazon Connect Customer instance, and the caller must have
 * permission to call `connect:DescribeInstanceAttribute` on it.
 *
 * This API is available only to Amazon Connect Global Resiliency customers. To onboard Customer Profiles to Amazon Connect Global
 * Resiliency, contact AWS Support.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CustomerProfilesClient, UpdateDomainReplicaDefinitionCommand } from "@aws-sdk/client-customer-profiles"; // ES Modules import
 * // const { CustomerProfilesClient, UpdateDomainReplicaDefinitionCommand } = require("@aws-sdk/client-customer-profiles"); // CommonJS import
 * // import type { CustomerProfilesClientConfig } from "@aws-sdk/client-customer-profiles";
 * const config = {}; // type is CustomerProfilesClientConfig
 * const client = new CustomerProfilesClient(config);
 * const input = { // UpdateDomainReplicaDefinitionRequest
 *   DomainName: "STRING_VALUE", // required
 *   Region: "STRING_VALUE", // required
 *   DeadLetterQueueUrl: "STRING_VALUE", // required
 * };
 * const command = new UpdateDomainReplicaDefinitionCommand(input);
 * const response = await client.send(command);
 * // { // UpdateDomainReplicaDefinitionResponse
 * //   DomainReplicaDefinition: { // DomainReplicaDefinition
 * //     Region: "STRING_VALUE", // required
 * //     KmsKey: "STRING_VALUE", // required
 * //     DeadLetterQueueUrl: "STRING_VALUE",
 * //     CreatedAt: new Date("TIMESTAMP"), // required
 * //     LastUpdatedAt: new Date("TIMESTAMP"), // required
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateDomainReplicaDefinitionCommandInput - {@link UpdateDomainReplicaDefinitionCommandInput}
 * @returns {@link UpdateDomainReplicaDefinitionCommandOutput}
 * @see {@link UpdateDomainReplicaDefinitionCommandInput} for command's `input` shape.
 * @see {@link UpdateDomainReplicaDefinitionCommandOutput} for command's `response` shape.
 * @see {@link CustomerProfilesClientResolvedConfig | config} for CustomerProfilesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action.
 *
 * @throws {@link BadRequestException} (client fault)
 *
 * The input you provided is invalid.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal service error occurred.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource does not exist, or access was denied.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * You exceeded the maximum number of requests.
 *
 * @throws {@link CustomerProfilesServiceException}
 *
 * Base exception class for all service exceptions from CustomerProfiles service.
 *
 * @public
 */
export class UpdateDomainReplicaDefinitionCommand extends command<UpdateDomainReplicaDefinitionCommandInput, UpdateDomainReplicaDefinitionCommandOutput>(
  _ep0,
  _mw0,
  "UpdateDomainReplicaDefinition",
  UpdateDomainReplicaDefinition$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateDomainReplicaDefinitionRequest;
      output: UpdateDomainReplicaDefinitionResponse;
    };
    sdk: {
      input: UpdateDomainReplicaDefinitionCommandInput;
      output: UpdateDomainReplicaDefinitionCommandOutput;
    };
  };
}
