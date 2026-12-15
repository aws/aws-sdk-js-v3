// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateProfileAssociationRequest, UpdateProfileAssociationResponse } from "../models/models_0";
import { UpdateProfileAssociation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateProfileAssociationCommand}.
 */
export interface UpdateProfileAssociationCommandInput extends UpdateProfileAssociationRequest {}
/**
 * @public
 *
 * The output of {@link UpdateProfileAssociationCommand}.
 */
export interface UpdateProfileAssociationCommandOutput extends UpdateProfileAssociationResponse, __MetadataBearer {}

/**
 * Updates the name or priority of the specified Route 53 Profile association with a VPC. Route 53 VPC Resolver evaluates the Profile
 * associations for a VPC in priority order, starting with the lowest value. Only the account that created the association can update it.
 *
 * When you change the priority, the association status is `UPDATING` until the change propagates, and then `COMPLETE`. While the status
 * is `UPDATING`, Route 53 VPC Resolver might still use the previous priority for some queries. When the status is `COMPLETE`, the new
 * priority applies to all queries from the VPC.
 *
 * The request fails with a `ValidationException` if another Profile association for the VPC already uses the priority that you specify,
 * or if the priority is outside the range 100–9900.
 *
 * You can update an association whose status is `CREATING`, `UPDATING`, or `COMPLETE`. The request fails with a `ConflictException` if
 * the association status is `DELETING`, `DELETED`, or `FAILED`, or if the account that owns the association is inactive.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { Route53ProfilesClient, UpdateProfileAssociationCommand } from "@aws-sdk/client-route53profiles"; // ES Modules import
 * // const { Route53ProfilesClient, UpdateProfileAssociationCommand } = require("@aws-sdk/client-route53profiles"); // CommonJS import
 * // import type { Route53ProfilesClientConfig } from "@aws-sdk/client-route53profiles";
 * const config = {}; // type is Route53ProfilesClientConfig
 * const client = new Route53ProfilesClient(config);
 * const input = { // UpdateProfileAssociationRequest
 *   ProfileAssociationId: "STRING_VALUE", // required
 *   Name: "STRING_VALUE",
 *   Priority: Number("int"),
 * };
 * const command = new UpdateProfileAssociationCommand(input);
 * const response = await client.send(command);
 * // { // UpdateProfileAssociationResponse
 * //   ProfileAssociation: { // ProfileAssociation
 * //     Id: "STRING_VALUE",
 * //     Name: "STRING_VALUE",
 * //     OwnerId: "STRING_VALUE",
 * //     ProfileId: "STRING_VALUE",
 * //     ResourceId: "STRING_VALUE",
 * //     Status: "COMPLETE" || "DELETING" || "UPDATING" || "CREATING" || "DELETED" || "FAILED",
 * //     StatusMessage: "STRING_VALUE",
 * //     CreationTime: new Date("TIMESTAMP"),
 * //     ModificationTime: new Date("TIMESTAMP"),
 * //     Priority: Number("int"),
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateProfileAssociationCommandInput - {@link UpdateProfileAssociationCommandInput}
 * @returns {@link UpdateProfileAssociationCommandOutput}
 * @see {@link UpdateProfileAssociationCommandInput} for command's `input` shape.
 * @see {@link UpdateProfileAssociationCommandOutput} for command's `response` shape.
 * @see {@link Route53ProfilesClientResolvedConfig | config} for Route53ProfilesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The current account doesn't have the IAM permissions required to perform the specified operation.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request you submitted conflicts with an existing request.
 *
 * @throws {@link InternalServiceErrorException} (client fault)
 *
 * An internal server error occured. Retry your request.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *
 * One or more parameters in this request are not valid.
 *
 * @throws {@link LimitExceededException} (client fault)
 *
 * The request caused one or more limits to be exceeded.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The resource you are associating is not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was throttled. Try again in a few minutes.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * You have provided an invalid command.
 *
 * @throws {@link Route53ProfilesServiceException}
 *
 * Base exception class for all service exceptions from Route53Profiles service.
 *
 * @public
 */
export class UpdateProfileAssociationCommand extends command<UpdateProfileAssociationCommandInput, UpdateProfileAssociationCommandOutput>(
  _ep0,
  _mw0,
  "UpdateProfileAssociation",
  UpdateProfileAssociation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateProfileAssociationRequest;
      output: UpdateProfileAssociationResponse;
    };
    sdk: {
      input: UpdateProfileAssociationCommandInput;
      output: UpdateProfileAssociationCommandOutput;
    };
  };
}
