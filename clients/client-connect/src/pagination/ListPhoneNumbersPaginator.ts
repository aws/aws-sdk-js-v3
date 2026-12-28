// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPhoneNumbersCommand,
  ListPhoneNumbersCommandInput,
  ListPhoneNumbersCommandOutput,
} from "../commands/ListPhoneNumbersCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPhoneNumbers: (
  config: ConnectPaginationConfiguration,
  input: ListPhoneNumbersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPhoneNumbersCommandOutput, NonNullable<ListPhoneNumbersCommandOutput["PhoneNumberSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListPhoneNumbersCommandInput,
  ListPhoneNumbersCommandOutput,
  NonNullable<ListPhoneNumbersCommandOutput["PhoneNumberSummaryList"]>[number]
>(ConnectClient, ListPhoneNumbersCommand, "NextToken", "NextToken", "MaxResults", "PhoneNumberSummaryList");
