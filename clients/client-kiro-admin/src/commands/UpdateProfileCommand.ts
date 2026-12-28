// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateProfileRequest, UpdateProfileResponse } from "../models/models_0";
import { UpdateProfile$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateProfileCommand}.
 */
export interface UpdateProfileCommandInput extends UpdateProfileRequest {}
/**
 * @public
 *
 * The output of {@link UpdateProfileCommand}.
 */
export interface UpdateProfileCommandOutput extends UpdateProfileResponse, __MetadataBearer {}

/**
 * Updates the name, description, code reference configuration, or encryption key of a Kiro profile. The update is asynchronous: the
 * profile status is `UPDATING` until the update finishes, and then `ACTIVE`.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { KiroAdminClient, UpdateProfileCommand } from "@aws-sdk/client-kiro-admin"; // ES Modules import
 * // const { KiroAdminClient, UpdateProfileCommand } = require("@aws-sdk/client-kiro-admin"); // CommonJS import
 * // import type { KiroAdminClientConfig } from "@aws-sdk/client-kiro-admin";
 * const config = {}; // type is KiroAdminClientConfig
 * const client = new KiroAdminClient(config);
 * const input = { // UpdateProfileRequest
 *   profileArn: "STRING_VALUE", // required
 *   profileName: "STRING_VALUE",
 *   description: "STRING_VALUE",
 *   referenceTrackerConfiguration: { // ReferenceTrackerConfiguration
 *     recommendationsWithReferences: "BLOCK" || "ALLOW", // required
 *   },
 *   kmsKeyArn: "STRING_VALUE",
 * };
 * const command = new UpdateProfileCommand(input);
 * const response = await client.send(command);
 * // { // UpdateProfileResponse
 * //   profileArn: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param UpdateProfileCommandInput - {@link UpdateProfileCommandInput}
 * @returns {@link UpdateProfileCommandOutput}
 * @see {@link UpdateProfileCommandInput} for command's `input` shape.
 * @see {@link UpdateProfileCommandOutput} for command's `response` shape.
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
 * @example Rename a profile
 * ```javascript
 * // Changes the name and description of a Kiro profile.
 * const input = {
 *   description: "Kiro profile for all engineering teams",
 *   profileArn: "arn:aws:codewhisperer:us-east-1:111122223333:profile/EXAMPLE12345",
 *   profileName: "RenamedProfile"
 * };
 * const command = new UpdateProfileCommand(input);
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
export class UpdateProfileCommand extends command<UpdateProfileCommandInput, UpdateProfileCommandOutput>(
  _ep0,
  _mw0,
  "UpdateProfile",
  UpdateProfile$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateProfileRequest;
      output: UpdateProfileResponse;
    };
    sdk: {
      input: UpdateProfileCommandInput;
      output: UpdateProfileCommandOutput;
    };
  };
}
