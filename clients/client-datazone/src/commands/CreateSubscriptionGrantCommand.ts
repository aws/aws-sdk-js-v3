// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateSubscriptionGrantInput, CreateSubscriptionGrantOutput } from "../models/models_1";
import { CreateSubscriptionGrant$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateSubscriptionGrantCommand}.
 */
export interface CreateSubscriptionGrantCommandInput extends CreateSubscriptionGrantInput {}
/**
 * @public
 *
 * The output of {@link CreateSubscriptionGrantCommand}.
 */
export interface CreateSubscriptionGrantCommandOutput extends CreateSubscriptionGrantOutput, __MetadataBearer {}

/**
 * <p>Creates a subsscription grant in Amazon DataZone.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { DataZoneClient, CreateSubscriptionGrantCommand } from "@aws-sdk/client-datazone"; // ES Modules import
 * // const { DataZoneClient, CreateSubscriptionGrantCommand } = require("@aws-sdk/client-datazone"); // CommonJS import
 * // import type { DataZoneClientConfig } from "@aws-sdk/client-datazone";
 * const config = {}; // type is DataZoneClientConfig
 * const client = new DataZoneClient(config);
 * const input = { // CreateSubscriptionGrantInput
 *   domainIdentifier: "STRING_VALUE", // required
 *   environmentIdentifier: "STRING_VALUE", // required
 *   subscriptionTargetIdentifier: "STRING_VALUE",
 *   grantedEntity: { // GrantedEntityInput Union: only one key present
 *     listing: { // ListingRevisionInput
 *       identifier: "STRING_VALUE", // required
 *       revision: "STRING_VALUE", // required
 *     },
 *   },
 *   assetTargetNames: [ // AssetTargetNames
 *     { // AssetTargetNameMap
 *       assetId: "STRING_VALUE", // required
 *       targetName: "STRING_VALUE", // required
 *     },
 *   ],
 *   clientToken: "STRING_VALUE",
 *   subscribedPrincipal: { // SubscribedPrincipalInput Union: only one key present
 *     project: { // SubscribedProjectInput
 *       identifier: "STRING_VALUE",
 *     },
 *     user: { // SubscribedUserInput
 *       identifier: "STRING_VALUE",
 *     },
 *     group: { // SubscribedGroupInput
 *       identifier: "STRING_VALUE",
 *     },
 *     iam: { // SubscribedIamPrincipalInput
 *       identifier: "STRING_VALUE",
 *     },
 *   },
 *   subscribedLocation: { // SubscribedLocation
 *     accountId: "STRING_VALUE", // required
 *     region: "STRING_VALUE", // required
 *   },
 * };
 * const command = new CreateSubscriptionGrantCommand(input);
 * const response = await client.send(command);
 * // { // CreateSubscriptionGrantOutput
 * //   id: "STRING_VALUE", // required
 * //   createdBy: "STRING_VALUE", // required
 * //   updatedBy: "STRING_VALUE",
 * //   domainId: "STRING_VALUE", // required
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   environmentId: "STRING_VALUE",
 * //   subscriptionTargetId: "STRING_VALUE", // required
 * //   grantedEntity: { // GrantedEntity Union: only one key present
 * //     listing: { // ListingRevision
 * //       id: "STRING_VALUE", // required
 * //       revision: "STRING_VALUE", // required
 * //     },
 * //   },
 * //   status: "PENDING" || "IN_PROGRESS" || "GRANT_FAILED" || "REVOKE_FAILED" || "GRANT_AND_REVOKE_FAILED" || "COMPLETED" || "INACCESSIBLE", // required
 * //   assets: [ // SubscribedAssets
 * //     { // SubscribedAsset
 * //       assetId: "STRING_VALUE", // required
 * //       assetRevision: "STRING_VALUE", // required
 * //       status: "GRANT_PENDING" || "REVOKE_PENDING" || "GRANT_IN_PROGRESS" || "REVOKE_IN_PROGRESS" || "GRANTED" || "REVOKED" || "GRANT_FAILED" || "REVOKE_FAILED", // required
 * //       targetName: "STRING_VALUE",
 * //       failureCause: { // FailureCause
 * //         message: "STRING_VALUE",
 * //       },
 * //       grantedTimestamp: new Date("TIMESTAMP"),
 * //       failureTimestamp: new Date("TIMESTAMP"),
 * //       assetScope: { // AssetScope
 * //         assetId: "STRING_VALUE", // required
 * //         filterIds: [ // FilterIds // required
 * //           "STRING_VALUE",
 * //         ],
 * //         status: "STRING_VALUE", // required
 * //         scopeName: "STRING_VALUE",
 * //         errorMessage: "STRING_VALUE",
 * //       },
 * //       permissions: { // Permissions Union: only one key present
 * //         s3: [ // S3Permissions
 * //           "READ" || "WRITE",
 * //         ],
 * //       },
 * //     },
 * //   ],
 * //   subscribedPrincipal: { // SubscribedPrincipal Union: only one key present
 * //     project: { // SubscribedProject
 * //       id: "STRING_VALUE",
 * //       name: "STRING_VALUE",
 * //     },
 * //     user: { // SubscribedUser
 * //       id: "STRING_VALUE",
 * //       details: { // UserProfileDetails Union: only one key present
 * //         iam: { // IamUserProfileDetails
 * //           arn: "STRING_VALUE",
 * //           principalId: "STRING_VALUE",
 * //           sessionName: "STRING_VALUE",
 * //           groupProfileId: "STRING_VALUE",
 * //         },
 * //         sso: { // SsoUserProfileDetails
 * //           username: "STRING_VALUE",
 * //           firstName: "STRING_VALUE",
 * //           lastName: "STRING_VALUE",
 * //         },
 * //       },
 * //     },
 * //     group: { // SubscribedGroup
 * //       id: "STRING_VALUE",
 * //       name: "STRING_VALUE",
 * //     },
 * //     iam: { // SubscribedIamPrincipal
 * //       principalArn: "STRING_VALUE",
 * //     },
 * //   },
 * //   subscribedLocation: { // SubscribedLocation
 * //     accountId: "STRING_VALUE", // required
 * //     region: "STRING_VALUE", // required
 * //   },
 * //   subscriptionId: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param CreateSubscriptionGrantCommandInput - {@link CreateSubscriptionGrantCommandInput}
 * @returns {@link CreateSubscriptionGrantCommandOutput}
 * @see {@link CreateSubscriptionGrantCommandInput} for command's `input` shape.
 * @see {@link CreateSubscriptionGrantCommandOutput} for command's `response` shape.
 * @see {@link DataZoneClientResolvedConfig | config} for DataZoneClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>There is a conflict while performing this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request has failed because of an unknown error, exception or failure.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource cannot be found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input fails to satisfy the constraints specified by the Amazon Web Services service.</p>
 *
 * @throws {@link UnauthorizedException} (client fault)
 *  <p>You do not have permission to perform this action.</p>
 *
 * @throws {@link DataZoneServiceException}
 * <p>Base exception class for all service exceptions from DataZone service.</p>
 *
 *
 * @public
 */
export class CreateSubscriptionGrantCommand extends command<CreateSubscriptionGrantCommandInput, CreateSubscriptionGrantCommandOutput>(
  _ep0,
  _mw0,
  "CreateSubscriptionGrant",
  CreateSubscriptionGrant$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateSubscriptionGrantInput;
      output: CreateSubscriptionGrantOutput;
    };
    sdk: {
      input: CreateSubscriptionGrantCommandInput;
      output: CreateSubscriptionGrantCommandOutput;
    };
  };
}
