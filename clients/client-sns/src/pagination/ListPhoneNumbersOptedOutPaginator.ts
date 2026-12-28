// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPhoneNumbersOptedOutCommand,
  ListPhoneNumbersOptedOutCommandInput,
  ListPhoneNumbersOptedOutCommandOutput,
} from "../commands/ListPhoneNumbersOptedOutCommand";
import { SNSClient } from "../SNSClient";
import type { SNSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPhoneNumbersOptedOut: (
  config: SNSPaginationConfiguration,
  input: ListPhoneNumbersOptedOutCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPhoneNumbersOptedOutCommandOutput, NonNullable<ListPhoneNumbersOptedOutCommandOutput["phoneNumbers"]>[number]> = createPaginator<
  SNSPaginationConfiguration,
  ListPhoneNumbersOptedOutCommandInput,
  ListPhoneNumbersOptedOutCommandOutput,
  NonNullable<ListPhoneNumbersOptedOutCommandOutput["phoneNumbers"]>[number]
>(SNSClient, ListPhoneNumbersOptedOutCommand, "nextToken", "nextToken", "", "phoneNumbers");
