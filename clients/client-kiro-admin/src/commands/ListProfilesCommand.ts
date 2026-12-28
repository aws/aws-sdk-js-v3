// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListProfilesRequest, ListProfilesResponse } from "../models/models_0";
import { ListProfiles$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListProfilesCommand}.
 */
export interface ListProfilesCommandInput extends ListProfilesRequest {}
/**
 * @public
 *
 * The output of {@link ListProfilesCommand}.
 */
export interface ListProfilesCommandOutput extends ListProfilesResponse, __MetadataBearer {}

/**
 * Lists one or more Kiro profiles that you have created.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { KiroAdminClient, ListProfilesCommand } from "@aws-sdk/client-kiro-admin"; // ES Modules import
 * // const { KiroAdminClient, ListProfilesCommand } = require("@aws-sdk/client-kiro-admin"); // CommonJS import
 * // import type { KiroAdminClientConfig } from "@aws-sdk/client-kiro-admin";
 * const config = {}; // type is KiroAdminClientConfig
 * const client = new KiroAdminClient(config);
 * const input = { // ListProfilesRequest
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListProfilesCommand(input);
 * const response = await client.send(command);
 * // { // ListProfilesResponse
 * //   profiles: [ // ProfileList // required
 * //     { // Profile
 * //       arn: "STRING_VALUE", // required
 * //       identityDetails: { // IdentityDetails Union: only one key present
 * //         ssoIdentityDetails: { // SSOIdentityDetails
 * //           instanceArn: "STRING_VALUE", // required
 * //           ssoRegion: "STRING_VALUE",
 * //         },
 * //         externalIdentityDetails: { // ExternalIdentityDetails
 * //           issuerUrl: "STRING_VALUE",
 * //           clientId: "STRING_VALUE",
 * //           scimEndpoint: "STRING_VALUE",
 * //           subscriptionStartType: "ADMIN" || "JUST_IN_TIME",
 * //           jitSubscriptionRoleArn: "STRING_VALUE",
 * //         },
 * //       },
 * //       profileName: "STRING_VALUE", // required
 * //       description: "STRING_VALUE",
 * //       status: "ACTIVE" || "CREATING" || "CREATE_FAILED" || "UPDATING" || "UPDATE_FAILED" || "DELETING" || "DELETE_FAILED",
 * //       creditPools: [ // CreditPoolList
 * //         { // CreditPool
 * //           arn: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListProfilesCommandInput - {@link ListProfilesCommandInput}
 * @returns {@link ListProfilesCommandOutput}
 * @see {@link ListProfilesCommandInput} for command's `input` shape.
 * @see {@link ListProfilesCommandOutput} for command's `response` shape.
 * @see {@link KiroAdminClientResolvedConfig | config} for KiroAdminClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  You don't have sufficient access to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was denied because of request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *  The input fails to satisfy the constraints specified by the service.
 *
 * @throws {@link KiroAdminServiceException}
 *
 * Base exception class for all service exceptions from KiroAdmin service.
 *
 * @example List the profiles in your account
 * ```javascript
 * // Lists the Kiro profiles in your account.
 * const input = {
 *   maxResults: 10
 * };
 * const command = new ListProfilesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   profiles: [
 *     {
 *       arn: "arn:aws:codewhisperer:us-east-1:111122223333:profile/EXAMPLE12345",
 *       creditPools: [
 *         {
 *           arn: "arn:aws:codewhisperer:us-east-1:111122223333:profile/0a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
 *         }
 *       ],
 *       description: "Kiro profile for the engineering organization",
 *       identityDetails: {
 *         externalIdentityDetails: {
 *           clientId: "example-client-id",
 *           issuerUrl: "https://idp.example.com",
 *           scimEndpoint: "https://scim.example.com/scim/v2",
 *           subscriptionStartType: "ADMIN"
 *         }
 *       },
 *       profileName: "ExampleProfile",
 *       status: "ACTIVE"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListProfilesCommand extends command<ListProfilesCommandInput, ListProfilesCommandOutput>(
  _ep0,
  _mw0,
  "ListProfiles",
  ListProfiles$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListProfilesRequest;
      output: ListProfilesResponse;
    };
    sdk: {
      input: ListProfilesCommandInput;
      output: ListProfilesCommandOutput;
    };
  };
}
