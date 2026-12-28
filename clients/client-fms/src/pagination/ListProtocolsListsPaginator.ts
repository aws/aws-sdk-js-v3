// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProtocolsListsCommand,
  ListProtocolsListsCommandInput,
  ListProtocolsListsCommandOutput,
} from "../commands/ListProtocolsListsCommand";
import { FMSClient } from "../FMSClient";
import type { FMSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProtocolsLists: (
  config: FMSPaginationConfiguration,
  input: ListProtocolsListsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProtocolsListsCommandOutput, NonNullable<ListProtocolsListsCommandOutput["ProtocolsLists"]>[number]> = createPaginator<
  FMSPaginationConfiguration,
  ListProtocolsListsCommandInput,
  ListProtocolsListsCommandOutput,
  NonNullable<ListProtocolsListsCommandOutput["ProtocolsLists"]>[number]
>(FMSClient, ListProtocolsListsCommand, "NextToken", "NextToken", "MaxResults", "ProtocolsLists");
