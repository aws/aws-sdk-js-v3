// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListDomainReplicaDefinitionsRequest, ListDomainReplicaDefinitionsResponse } from "../models/models_0";
import { ListDomainReplicaDefinitions$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListDomainReplicaDefinitionsCommand}.
 */
export interface ListDomainReplicaDefinitionsCommandInput extends ListDomainReplicaDefinitionsRequest {}
/**
 * @public
 *
 * The output of {@link ListDomainReplicaDefinitionsCommand}.
 */
export interface ListDomainReplicaDefinitionsCommandOutput extends ListDomainReplicaDefinitionsResponse, __MetadataBearer {}

/**
 * Returns the replica definitions of a domain.
 *
 * This API is available only to Amazon Connect Global Resiliency customers. To onboard Customer Profiles to Amazon Connect Global
 * Resiliency, contact AWS Support.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CustomerProfilesClient, ListDomainReplicaDefinitionsCommand } from "@aws-sdk/client-customer-profiles"; // ES Modules import
 * // const { CustomerProfilesClient, ListDomainReplicaDefinitionsCommand } = require("@aws-sdk/client-customer-profiles"); // CommonJS import
 * // import type { CustomerProfilesClientConfig } from "@aws-sdk/client-customer-profiles";
 * const config = {}; // type is CustomerProfilesClientConfig
 * const client = new CustomerProfilesClient(config);
 * const input = { // ListDomainReplicaDefinitionsRequest
 *   DomainName: "STRING_VALUE", // required
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListDomainReplicaDefinitionsCommand(input);
 * const response = await client.send(command);
 * // { // ListDomainReplicaDefinitionsResponse
 * //   DomainReplicaDefinitions: [ // DomainReplicaDefinitionList // required
 * //     { // DomainReplicaDefinition
 * //       Region: "STRING_VALUE", // required
 * //       KmsKey: "STRING_VALUE", // required
 * //       DeadLetterQueueUrl: "STRING_VALUE",
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       LastUpdatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListDomainReplicaDefinitionsCommandInput - {@link ListDomainReplicaDefinitionsCommandInput}
 * @returns {@link ListDomainReplicaDefinitionsCommandOutput}
 * @see {@link ListDomainReplicaDefinitionsCommandInput} for command's `input` shape.
 * @see {@link ListDomainReplicaDefinitionsCommandOutput} for command's `response` shape.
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
export class ListDomainReplicaDefinitionsCommand extends command<ListDomainReplicaDefinitionsCommandInput, ListDomainReplicaDefinitionsCommandOutput>(
  _ep0,
  _mw0,
  "ListDomainReplicaDefinitions",
  ListDomainReplicaDefinitions$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListDomainReplicaDefinitionsRequest;
      output: ListDomainReplicaDefinitionsResponse;
    };
    sdk: {
      input: ListDomainReplicaDefinitionsCommandInput;
      output: ListDomainReplicaDefinitionsCommandOutput;
    };
  };
}
