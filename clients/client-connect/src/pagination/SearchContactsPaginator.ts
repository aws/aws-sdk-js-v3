// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchContactsCommand,
  SearchContactsCommandInput,
  SearchContactsCommandOutput,
} from "../commands/SearchContactsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchContacts: (
  config: ConnectPaginationConfiguration,
  input: SearchContactsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchContactsCommandOutput, NonNullable<SearchContactsCommandOutput["Contacts"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchContactsCommandInput,
  SearchContactsCommandOutput,
  NonNullable<SearchContactsCommandOutput["Contacts"]>[number]
>(ConnectClient, SearchContactsCommand, "NextToken", "NextToken", "MaxResults", "Contacts");
