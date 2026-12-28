// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMembersOfAddressListCommand,
  ListMembersOfAddressListCommandInput,
  ListMembersOfAddressListCommandOutput,
} from "../commands/ListMembersOfAddressListCommand";
import { MailManagerClient } from "../MailManagerClient";
import type { MailManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMembersOfAddressList: (
  config: MailManagerPaginationConfiguration,
  input: ListMembersOfAddressListCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMembersOfAddressListCommandOutput, NonNullable<ListMembersOfAddressListCommandOutput["Addresses"]>[number]> = createPaginator<
  MailManagerPaginationConfiguration,
  ListMembersOfAddressListCommandInput,
  ListMembersOfAddressListCommandOutput,
  NonNullable<ListMembersOfAddressListCommandOutput["Addresses"]>[number]
>(MailManagerClient, ListMembersOfAddressListCommand, "NextToken", "NextToken", "PageSize", "Addresses");
