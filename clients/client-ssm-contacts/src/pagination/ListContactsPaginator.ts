// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContactsCommand,
  ListContactsCommandInput,
  ListContactsCommandOutput,
} from "../commands/ListContactsCommand";
import { SSMContactsClient } from "../SSMContactsClient";
import type { SSMContactsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContacts: (
  config: SSMContactsPaginationConfiguration,
  input: ListContactsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContactsCommandOutput, NonNullable<ListContactsCommandOutput["Contacts"]>[number]> = createPaginator<
  SSMContactsPaginationConfiguration,
  ListContactsCommandInput,
  ListContactsCommandOutput,
  NonNullable<ListContactsCommandOutput["Contacts"]>[number]
>(SSMContactsClient, ListContactsCommand, "NextToken", "NextToken", "MaxResults", "Contacts");
