// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateFolderMembershipRequest, CreateFolderMembershipResponse } from "../models/models_3";
import { CreateFolderMembership$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateFolderMembershipCommand}.
 */
export interface CreateFolderMembershipCommandInput extends CreateFolderMembershipRequest {}
/**
 * @public
 *
 * The output of {@link CreateFolderMembershipCommand}.
 */
export interface CreateFolderMembershipCommandOutput extends CreateFolderMembershipResponse, __MetadataBearer {}

/**
 * Adds an asset, such as a dashboard, analysis, or dataset into a folder.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { QuickSightClient, CreateFolderMembershipCommand } from "@aws-sdk/client-quicksight"; // ES Modules import
 * // const { QuickSightClient, CreateFolderMembershipCommand } = require("@aws-sdk/client-quicksight"); // CommonJS import
 * // import type { QuickSightClientConfig } from "@aws-sdk/client-quicksight";
 * const config = {}; // type is QuickSightClientConfig
 * const client = new QuickSightClient(config);
 * const input = { // CreateFolderMembershipRequest
 *   AwsAccountId: "STRING_VALUE", // required
 *   FolderId: "STRING_VALUE", // required
 *   MemberId: "STRING_VALUE", // required
 *   MemberType: "DASHBOARD" || "ANALYSIS" || "DATASET" || "DATASOURCE" || "TOPIC", // required
 * };
 * const command = new CreateFolderMembershipCommand(input);
 * const response = await client.send(command);
 * // { // CreateFolderMembershipResponse
 * //   Status: Number("int"),
 * //   FolderMember: { // FolderMember
 * //     MemberId: "STRING_VALUE",
 * //     MemberType: "DASHBOARD" || "ANALYSIS" || "DATASET" || "DATASOURCE" || "TOPIC",
 * //   },
 * //   RequestId: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param CreateFolderMembershipCommandInput - {@link CreateFolderMembershipCommandInput}
 * @returns {@link CreateFolderMembershipCommandOutput}
 * @see {@link CreateFolderMembershipCommandInput} for command's `input` shape.
 * @see {@link CreateFolderMembershipCommandOutput} for command's `response` shape.
 * @see {@link QuickSightClientResolvedConfig | config} for QuickSightClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have access to this item. The provided credentials couldn't be validated. You might not be authorized to carry out the
 * request. Make sure that your account is authorized to use the Amazon Quick Sight service, that your policies have the correct
 * permissions, and that you are using the correct credentials.
 *
 * @throws {@link InternalFailureException} (server fault)
 *
 * An internal failure occurred.
 *
 * @throws {@link InvalidParameterValueException} (client fault)
 *
 * One or more parameters has a value that isn't valid.
 *
 * @throws {@link LimitExceededException} (client fault)
 *
 * A limit is exceeded.
 *
 * @throws {@link ResourceExistsException} (client fault)
 *
 * The resource specified already exists.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * One or more resources can't be found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * Access is throttled.
 *
 * @throws {@link UnsupportedUserEditionException} (client fault)
 *
 * This error indicates that you are calling an operation on an Amazon Quick Suite subscription where the edition doesn't include support
 * for that operation. Amazon Quick Suite currently has Standard Edition and Enterprise Edition. Not every operation and capability is
 * available in every edition.
 *
 * @throws {@link QuickSightServiceException}
 *
 * Base exception class for all service exceptions from QuickSight service.
 *
 * @public
 */
export class CreateFolderMembershipCommand extends command<CreateFolderMembershipCommandInput, CreateFolderMembershipCommandOutput>(
  _ep0,
  _mw0,
  "CreateFolderMembership",
  CreateFolderMembership$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateFolderMembershipRequest;
      output: CreateFolderMembershipResponse;
    };
    sdk: {
      input: CreateFolderMembershipCommandInput;
      output: CreateFolderMembershipCommandOutput;
    };
  };
}
