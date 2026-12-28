// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAddressListsCommand,
  ListAddressListsCommandInput,
  ListAddressListsCommandOutput,
} from "../commands/ListAddressListsCommand";
import { MailManagerClient } from "../MailManagerClient";
import type { MailManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAddressLists: (
  config: MailManagerPaginationConfiguration,
  input: ListAddressListsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAddressListsCommandOutput, NonNullable<ListAddressListsCommandOutput["AddressLists"]>[number]> = createPaginator<
  MailManagerPaginationConfiguration,
  ListAddressListsCommandInput,
  ListAddressListsCommandOutput,
  NonNullable<ListAddressListsCommandOutput["AddressLists"]>[number]
>(MailManagerClient, ListAddressListsCommand, "NextToken", "NextToken", "PageSize", "AddressLists");
