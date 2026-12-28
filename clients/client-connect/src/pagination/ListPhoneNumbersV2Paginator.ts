// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPhoneNumbersV2Command,
  ListPhoneNumbersV2CommandInput,
  ListPhoneNumbersV2CommandOutput,
} from "../commands/ListPhoneNumbersV2Command";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPhoneNumbersV2: (
  config: ConnectPaginationConfiguration,
  input: ListPhoneNumbersV2CommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPhoneNumbersV2CommandOutput, NonNullable<ListPhoneNumbersV2CommandOutput["ListPhoneNumbersSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListPhoneNumbersV2CommandInput,
  ListPhoneNumbersV2CommandOutput,
  NonNullable<ListPhoneNumbersV2CommandOutput["ListPhoneNumbersSummaryList"]>[number]
>(ConnectClient, ListPhoneNumbersV2Command, "NextToken", "NextToken", "MaxResults", "ListPhoneNumbersSummaryList");
