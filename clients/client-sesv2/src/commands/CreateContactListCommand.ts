// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateContactListRequest, CreateContactListResponse } from "../models/models_0";
import { CreateContactList$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateContactListCommand}.
 */
export interface CreateContactListCommandInput extends CreateContactListRequest {}
/**
 * @public
 *
 * The output of {@link CreateContactListCommand}.
 */
export interface CreateContactListCommandOutput extends CreateContactListResponse, __MetadataBearer {}

/**
 * Creates a contact list.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SESv2Client, CreateContactListCommand } from "@aws-sdk/client-sesv2"; // ES Modules import
 * // const { SESv2Client, CreateContactListCommand } = require("@aws-sdk/client-sesv2"); // CommonJS import
 * // import type { SESv2ClientConfig } from "@aws-sdk/client-sesv2";
 * const config = {}; // type is SESv2ClientConfig
 * const client = new SESv2Client(config);
 * const input = { // CreateContactListRequest
 *   ContactListName: "STRING_VALUE", // required
 *   Topics: [ // Topics
 *     { // Topic
 *       TopicName: "STRING_VALUE", // required
 *       DisplayName: "STRING_VALUE", // required
 *       Description: "STRING_VALUE",
 *       DefaultSubscriptionStatus: "OPT_IN" || "OPT_OUT", // required
 *       SubscriptionManagement: "ENABLED" || "DISABLED",
 *     },
 *   ],
 *   Description: "STRING_VALUE",
 *   Tags: [ // TagList
 *     { // Tag
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE", // required
 *     },
 *   ],
 *   AttributesSchema: { // ContactAttributesSchema
 *     "<keys>": "STRING" || "NUMBER" || "BOOLEAN" || "DATE",
 *   },
 * };
 * const command = new CreateContactListCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param CreateContactListCommandInput - {@link CreateContactListCommandInput}
 * @returns {@link CreateContactListCommandOutput}
 * @see {@link CreateContactListCommandInput} for command's `input` shape.
 * @see {@link CreateContactListCommandOutput} for command's `response` shape.
 * @see {@link SESv2ClientResolvedConfig | config} for SESv2Client's `config` shape.
 *
 * @throws {@link AlreadyExistsException} (client fault)
 *
 * The resource specified in your request already exists.
 *
 * @throws {@link BadRequestException} (client fault)
 *
 * The input you provided is invalid.
 *
 * @throws {@link LimitExceededException} (client fault)
 *
 * There are too many instances of the specified resource type.
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *
 * Too many requests have been made to the operation.
 *
 * @throws {@link SESv2ServiceException}
 *
 * Base exception class for all service exceptions from SESv2 service.
 *
 * @public
 */
export class CreateContactListCommand extends command<CreateContactListCommandInput, CreateContactListCommandOutput>(
  _ep0,
  _mw0,
  "CreateContactList",
  CreateContactList$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateContactListRequest;
      output: {};
    };
    sdk: {
      input: CreateContactListCommandInput;
      output: CreateContactListCommandOutput;
    };
  };
}
