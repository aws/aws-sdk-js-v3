// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateProfileRequest, CreateProfileResponse } from "../models/models_0";
import { CreateProfile$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateProfileCommand}.
 */
export interface CreateProfileCommandInput extends CreateProfileRequest {}
/**
 * @public
 *
 * The output of {@link CreateProfileCommand}.
 */
export interface CreateProfileCommandOutput extends CreateProfileResponse, __MetadataBearer {}

/**
 * Creates a Kiro profile, which you can then use to give the users and groups of an identity source access to Kiro. Creation is
 * asynchronous: the profile status is `CREATING` until it is `ACTIVE` or `CREATE_FAILED`. An account can have one profile.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { KiroAdminClient, CreateProfileCommand } from "@aws-sdk/client-kiro-admin"; // ES Modules import
 * // const { KiroAdminClient, CreateProfileCommand } = require("@aws-sdk/client-kiro-admin"); // CommonJS import
 * // import type { KiroAdminClientConfig } from "@aws-sdk/client-kiro-admin";
 * const config = {}; // type is KiroAdminClientConfig
 * const client = new KiroAdminClient(config);
 * const input = { // CreateProfileRequest
 *   identitySource: { // IdentitySource Union: only one key present
 *     ssoIdentitySource: { // SSOIdentitySource
 *       instanceArn: "STRING_VALUE", // required
 *       ssoRegion: "STRING_VALUE",
 *     },
 *     externalIdentitySource: { // ExternalIdentitySource
 *       issuerUrl: "STRING_VALUE", // required
 *       clientId: "STRING_VALUE", // required
 *       subscriptionStartType: "ADMIN" || "JUST_IN_TIME",
 *       jitSubscriptionRoleArn: "STRING_VALUE",
 *       oidcClaimKeys: { // OIDCClaimKeys
 *         tokenIdClaimKey: "STRING_VALUE", // required
 *         userIdClaimKey: "STRING_VALUE", // required
 *         appClaimKey: "STRING_VALUE", // required
 *       },
 *     },
 *   },
 *   profileName: "STRING_VALUE", // required
 *   description: "STRING_VALUE",
 *   referenceTrackerConfiguration: { // ReferenceTrackerConfiguration
 *     recommendationsWithReferences: "BLOCK" || "ALLOW", // required
 *   },
 *   clientToken: "STRING_VALUE",
 *   kmsKeyArn: "STRING_VALUE",
 *   tags: [ // TagList
 *     { // Tag
 *       key: "STRING_VALUE", // required
 *       value: "STRING_VALUE", // required
 *     },
 *   ],
 * };
 * const command = new CreateProfileCommand(input);
 * const response = await client.send(command);
 * // { // CreateProfileResponse
 * //   profileArn: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreateProfileCommandInput - {@link CreateProfileCommandInput}
 * @returns {@link CreateProfileCommandOutput}
 * @see {@link CreateProfileCommandInput} for command's `input` shape.
 * @see {@link CreateProfileCommandOutput} for command's `response` shape.
 * @see {@link KiroAdminClientResolvedConfig | config} for KiroAdminClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  You don't have sufficient access to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *  The request conflicts with the current state of the resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The specified resource doesn't exist.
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
 * @example Create a profile that uses IAM Identity Center
 * ```javascript
 * // Creates a Kiro profile that uses an IAM Identity Center instance as its identity source.
 * const input = {
 *   description: "Kiro profile for the engineering organization",
 *   identitySource: {
 *     ssoIdentitySource: {
 *       instanceArn: "arn:aws:sso:::instance/ssoins-1234567890abcdef",
 *       ssoRegion: "us-east-1"
 *     }
 *   },
 *   profileName: "ExampleProfile",
 *   referenceTrackerConfiguration: {
 *     recommendationsWithReferences: "ALLOW"
 *   }
 * };
 * const command = new CreateProfileCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   profileArn: "arn:aws:codewhisperer:us-east-1:111122223333:profile/EXAMPLE12345"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateProfileCommand extends command<CreateProfileCommandInput, CreateProfileCommandOutput>(
  _ep0,
  _mw0,
  "CreateProfile",
  CreateProfile$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateProfileRequest;
      output: CreateProfileResponse;
    };
    sdk: {
      input: CreateProfileCommandInput;
      output: CreateProfileCommandOutput;
    };
  };
}
