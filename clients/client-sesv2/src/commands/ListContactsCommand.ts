// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListContactsRequest, ListContactsResponse } from "../models/models_0";
import { ListContacts$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListContactsCommand}.
 */
export interface ListContactsCommandInput extends ListContactsRequest {}
/**
 * @public
 *
 * The output of {@link ListContactsCommand}.
 */
export interface ListContactsCommandOutput extends ListContactsResponse, __MetadataBearer {}

/**
 * Lists the contacts present in a specific contact list.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SESv2Client, ListContactsCommand } from "@aws-sdk/client-sesv2"; // ES Modules import
 * // const { SESv2Client, ListContactsCommand } = require("@aws-sdk/client-sesv2"); // CommonJS import
 * // import type { SESv2ClientConfig } from "@aws-sdk/client-sesv2";
 * const config = {}; // type is SESv2ClientConfig
 * const client = new SESv2Client(config);
 * const input = { // ListContactsRequest
 *   ContactListName: "STRING_VALUE", // required
 *   Filter: { // ListContactsFilter
 *     FilteredStatus: "OPT_IN" || "OPT_OUT",
 *     TopicFilter: { // TopicFilter
 *       TopicName: "STRING_VALUE",
 *       UseDefaultIfPreferenceUnavailable: true || false,
 *     },
 *     AttributeFilter: { // ContactAttributeFilter
 *       LogicalOperator: "AND" || "OR", // required
 *       FilterGroups: [ // ContactAttributeFilterGroups // required
 *         { // ContactAttributeFilterGroup
 *           LogicalOperator: "AND" || "OR", // required
 *           Expressions: [ // ContactAttributeExpressions // required
 *             { // ContactAttributeExpression Union: only one key present
 *               StringExpression: { // ContactAttributeStringExpression
 *                 AttributeName: "STRING_VALUE", // required
 *                 Operator: "EQUALS" || "NOT_EQUALS" || "CONTAINS" || "NOT_CONTAINS", // required
 *                 Values: [ // ContactAttributeStringValues // required
 *                   "STRING_VALUE",
 *                 ],
 *               },
 *               NumberExpression: { // ContactAttributeNumberExpression
 *                 AttributeName: "STRING_VALUE", // required
 *                 Operator: "EQUALS" || "NOT_EQUALS" || "GREATER_THAN" || "GREATER_THAN_OR_EQUAL" || "LESS_THAN" || "LESS_THAN_OR_EQUAL", // required
 *                 Values: [ // ContactAttributeNumberValues
 *                   Number("double"),
 *                 ],
 *                 Value: Number("double"),
 *               },
 *               BooleanExpression: { // ContactAttributeBooleanExpression
 *                 AttributeName: "STRING_VALUE", // required
 *                 Operator: "IS_TRUE" || "IS_FALSE", // required
 *               },
 *               DateExpression: { // ContactAttributeDateExpression
 *                 AttributeName: "STRING_VALUE", // required
 *                 Operator: "BEFORE" || "AFTER", // required
 *                 Value: new Date("TIMESTAMP"), // required
 *               },
 *               ExistenceExpression: { // ContactAttributeExistenceExpression
 *                 AttributeName: "STRING_VALUE", // required
 *                 Operator: "EXISTS" || "NOT_EXISTS", // required
 *               },
 *             },
 *           ],
 *         },
 *       ],
 *     },
 *   },
 *   PageSize: Number("int"),
 *   NextToken: "STRING_VALUE",
 *   AttributesToGet: [ // ContactAttributesToGet
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new ListContactsCommand(input);
 * const response = await client.send(command);
 * // { // ListContactsResponse
 * //   Contacts: [ // ListOfContacts
 * //     { // Contact
 * //       EmailAddress: "STRING_VALUE",
 * //       TopicPreferences: [ // TopicPreferenceList
 * //         { // TopicPreference
 * //           TopicName: "STRING_VALUE", // required
 * //           SubscriptionStatus: "OPT_IN" || "OPT_OUT", // required
 * //         },
 * //       ],
 * //       TopicDefaultPreferences: [
 * //         {
 * //           TopicName: "STRING_VALUE", // required
 * //           SubscriptionStatus: "OPT_IN" || "OPT_OUT", // required
 * //         },
 * //       ],
 * //       UnsubscribeAll: true || false,
 * //       AttributesData: "STRING_VALUE",
 * //       LastUpdatedTimestamp: new Date("TIMESTAMP"),
 * //       ContactExpiryTime: new Date("TIMESTAMP"),
 * //       DefaultSubscriptionStatus: "INHERIT" || "OPT_OUT",
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListContactsCommandInput - {@link ListContactsCommandInput}
 * @returns {@link ListContactsCommandOutput}
 * @see {@link ListContactsCommandInput} for command's `input` shape.
 * @see {@link ListContactsCommandOutput} for command's `response` shape.
 * @see {@link SESv2ClientResolvedConfig | config} for SESv2Client's `config` shape.
 *
 * @throws {@link BadRequestException} (client fault)
 *
 * The input you provided is invalid.
 *
 * @throws {@link NotFoundException} (client fault)
 *
 * The resource you attempted to access doesn't exist.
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
export class ListContactsCommand extends command<ListContactsCommandInput, ListContactsCommandOutput>(
  _ep0,
  _mw0,
  "ListContacts",
  ListContacts$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListContactsRequest;
      output: ListContactsResponse;
    };
    sdk: {
      input: ListContactsCommandInput;
      output: ListContactsCommandOutput;
    };
  };
}
