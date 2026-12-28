// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSMSSandboxPhoneNumbersCommand,
  ListSMSSandboxPhoneNumbersCommandInput,
  ListSMSSandboxPhoneNumbersCommandOutput,
} from "../commands/ListSMSSandboxPhoneNumbersCommand";
import { SNSClient } from "../SNSClient";
import type { SNSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSMSSandboxPhoneNumbers: (
  config: SNSPaginationConfiguration,
  input: ListSMSSandboxPhoneNumbersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSMSSandboxPhoneNumbersCommandOutput, NonNullable<ListSMSSandboxPhoneNumbersCommandOutput["PhoneNumbers"]>[number]> = createPaginator<
  SNSPaginationConfiguration,
  ListSMSSandboxPhoneNumbersCommandInput,
  ListSMSSandboxPhoneNumbersCommandOutput,
  NonNullable<ListSMSSandboxPhoneNumbersCommandOutput["PhoneNumbers"]>[number]
>(SNSClient, ListSMSSandboxPhoneNumbersCommand, "NextToken", "NextToken", "MaxResults", "PhoneNumbers");
