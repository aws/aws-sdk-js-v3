// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateMembershipRequest, CreateMembershipResponse } from "../models/models_0";
import { CreateMembership$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateMembershipCommand}.
 */
export interface CreateMembershipCommandInput extends CreateMembershipRequest {}
/**
 * @public
 *
 * The output of {@link CreateMembershipCommand}.
 */
export interface CreateMembershipCommandOutput extends CreateMembershipResponse, __MetadataBearer {}

/**
 * <p>Creates a new membership.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SecurityIRClient, CreateMembershipCommand } from "@aws-sdk/client-security-ir"; // ES Modules import
 * // const { SecurityIRClient, CreateMembershipCommand } = require("@aws-sdk/client-security-ir"); // CommonJS import
 * // import type { SecurityIRClientConfig } from "@aws-sdk/client-security-ir";
 * const config = {}; // type is SecurityIRClientConfig
 * const client = new SecurityIRClient(config);
 * const input = { // CreateMembershipRequest
 *   clientToken: "STRING_VALUE",
 *   membershipName: "STRING_VALUE", // required
 *   incidentResponseTeam: [ // IncidentResponseTeam // required
 *     { // IncidentResponder
 *       name: "STRING_VALUE", // required
 *       jobTitle: "STRING_VALUE", // required
 *       email: "STRING_VALUE", // required
 *       communicationPreferences: [ // CommunicationPreferences
 *         "Case Created" || "Case Updated" || "Case Acknowledged" || "Case Closed" || "Case Updated To Service Managed" || "Case Status Updated" || "Case Pending Customer Action Reminder" || "Case Attachment Url Uploaded" || "Case Comment Added" || "Case Comment Updated" || "Membership Created" || "Membership Updated" || "Membership Cancelled" || "Register Delegated Administrator" || "Deregister Delegated Administrator" || "Disable AWS Service Access",
 *       ],
 *     },
 *   ],
 *   optInFeatures: [ // OptInFeatures
 *     { // OptInFeature
 *       featureName: "Triage", // required
 *       isEnabled: true || false, // required
 *     },
 *   ],
 *   tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 *   coverEntireOrganization: true || false,
 * };
 * const command = new CreateMembershipCommand(input);
 * const response = await client.send(command);
 * // { // CreateMembershipResponse
 * //   membershipId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreateMembershipCommandInput - {@link CreateMembershipCommandInput}
 * @returns {@link CreateMembershipCommandOutput}
 * @see {@link CreateMembershipCommandInput} for command's `input` shape.
 * @see {@link CreateMembershipCommandOutput} for command's `response` shape.
 * @see {@link SecurityIRClientResolvedConfig | config} for SecurityIRClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p/>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>Returned when there is a conflict with the current state of the resource.</p> <p>For UpdateResolverType, this error may occur when attempting to change an AWS-supported case to Self-managed, which is not supported.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p/>
 *
 * @throws {@link InvalidTokenException} (client fault)
 *  <p/>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p/>
 *
 * @throws {@link SecurityIncidentResponseNotActiveException} (client fault)
 *  <p/>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p/>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p/>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>Returned when the request contains invalid parameters.</p> <p>For UpdateResolverType, this error may occur when attempting an unsupported resolver type transition.</p>
 *
 * @throws {@link SecurityIRServiceException}
 * <p>Base exception class for all service exceptions from SecurityIR service.</p>
 *
 *
 * @example Invoke CreateMembership
 * ```javascript
 * //
 * const input = {
 *   incidentResponseTeam: [
 *     {
 *       email: "bob.jones@gmail.com",
 *       jobTitle: "Security Responder",
 *       name: "Bob Jones"
 *     },
 *     {
 *       email: "alice@example.com",
 *       jobTitle: "CEO",
 *       name: "Alice"
 *     }
 *   ],
 *   membershipName: "Example Membership Name.",
 *   optInFeatures: [
 *     {
 *       featureName: "Triage",
 *       isEnabled: true
 *     }
 *   ]
 * };
 * const command = new CreateMembershipCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   membershipId: "m-abcd1234efgh"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateMembershipCommand extends command<CreateMembershipCommandInput, CreateMembershipCommandOutput>(
  _ep0,
  _mw0,
  "CreateMembership",
  CreateMembership$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateMembershipRequest;
      output: CreateMembershipResponse;
    };
    sdk: {
      input: CreateMembershipCommandInput;
      output: CreateMembershipCommandOutput;
    };
  };
}
