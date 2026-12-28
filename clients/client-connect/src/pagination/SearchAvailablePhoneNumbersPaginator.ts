// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchAvailablePhoneNumbersCommand,
  SearchAvailablePhoneNumbersCommandInput,
  SearchAvailablePhoneNumbersCommandOutput,
} from "../commands/SearchAvailablePhoneNumbersCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchAvailablePhoneNumbers: (
  config: ConnectPaginationConfiguration,
  input: SearchAvailablePhoneNumbersCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchAvailablePhoneNumbersCommandOutput, NonNullable<SearchAvailablePhoneNumbersCommandOutput["AvailableNumbersList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchAvailablePhoneNumbersCommandInput,
  SearchAvailablePhoneNumbersCommandOutput,
  NonNullable<SearchAvailablePhoneNumbersCommandOutput["AvailableNumbersList"]>[number]
>(ConnectClient, SearchAvailablePhoneNumbersCommand, "NextToken", "NextToken", "MaxResults", "AvailableNumbersList");
