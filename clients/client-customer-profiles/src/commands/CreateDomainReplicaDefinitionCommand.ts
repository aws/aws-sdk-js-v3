// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateDomainReplicaDefinitionRequest, CreateDomainReplicaDefinitionResponse } from "../models/models_0";
import { CreateDomainReplicaDefinition$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateDomainReplicaDefinitionCommand}.
 */
export interface CreateDomainReplicaDefinitionCommandInput extends CreateDomainReplicaDefinitionRequest {}
/**
 * @public
 *
 * The output of {@link CreateDomainReplicaDefinitionCommand}.
 */
export interface CreateDomainReplicaDefinitionCommandOutput extends CreateDomainReplicaDefinitionResponse, __MetadataBearer {}

/**
 * <p>Creates a replica definition for a domain. The replica definition enables replication of
 *          the domain's Customer Profiles configuration to the specified replica Region.</p>
 *          <p>This API is available only to Amazon Connect Global Resiliency customers. To onboard Customer Profiles to Amazon Connect
 *          Global Resiliency, contact AWS Support.</p>
 *          <p>A domain can have only one replica definition. Replication is supported between US East
 *          (N. Virginia) and US West (Oregon), so the replica Region is the other Region of this pair.
 *          You can create a replica definition only for a domain that contains no profiles, and you
 *          cannot create one for a domain that was itself created by replication. After you create a
 *          replica definition, you cannot change its <code>KmsKey</code>.</p>
 *          <p>If the domain is associated with an Amazon Connect instance, it must be an Amazon Connect Customer
 *          instance, and the caller must have permission to call
 *          <code>connect:DescribeInstanceAttribute</code> on it.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CustomerProfilesClient, CreateDomainReplicaDefinitionCommand } from "@aws-sdk/client-customer-profiles"; // ES Modules import
 * // const { CustomerProfilesClient, CreateDomainReplicaDefinitionCommand } = require("@aws-sdk/client-customer-profiles"); // CommonJS import
 * // import type { CustomerProfilesClientConfig } from "@aws-sdk/client-customer-profiles";
 * const config = {}; // type is CustomerProfilesClientConfig
 * const client = new CustomerProfilesClient(config);
 * const input = { // CreateDomainReplicaDefinitionRequest
 *   DomainName: "STRING_VALUE", // required
 *   Region: "STRING_VALUE", // required
 *   KmsKey: "STRING_VALUE", // required
 *   DeadLetterQueueUrl: "STRING_VALUE",
 * };
 * const command = new CreateDomainReplicaDefinitionCommand(input);
 * const response = await client.send(command);
 * // { // CreateDomainReplicaDefinitionResponse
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
 * @param CreateDomainReplicaDefinitionCommandInput - {@link CreateDomainReplicaDefinitionCommandInput}
 * @returns {@link CreateDomainReplicaDefinitionCommandOutput}
 * @see {@link CreateDomainReplicaDefinitionCommandInput} for command's `input` shape.
 * @see {@link CreateDomainReplicaDefinitionCommandOutput} for command's `response` shape.
 * @see {@link CustomerProfilesClientResolvedConfig | config} for CustomerProfilesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p>
 *
 * @throws {@link BadRequestException} (client fault)
 *  <p>The input you provided is invalid.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal service error occurred.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource does not exist, or access was denied.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>You exceeded the maximum number of requests.</p>
 *
 * @throws {@link CustomerProfilesServiceException}
 * <p>Base exception class for all service exceptions from CustomerProfiles service.</p>
 *
 *
 * @public
 */
export class CreateDomainReplicaDefinitionCommand extends command<CreateDomainReplicaDefinitionCommandInput, CreateDomainReplicaDefinitionCommandOutput>(
  _ep0,
  _mw0,
  "CreateDomainReplicaDefinition",
  CreateDomainReplicaDefinition$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateDomainReplicaDefinitionRequest;
      output: CreateDomainReplicaDefinitionResponse;
    };
    sdk: {
      input: CreateDomainReplicaDefinitionCommandInput;
      output: CreateDomainReplicaDefinitionCommandOutput;
    };
  };
}
