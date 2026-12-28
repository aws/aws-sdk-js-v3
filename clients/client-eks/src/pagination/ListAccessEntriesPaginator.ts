// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccessEntriesCommand,
  ListAccessEntriesCommandInput,
  ListAccessEntriesCommandOutput,
} from "../commands/ListAccessEntriesCommand";
import { EKSClient } from "../EKSClient";
import type { EKSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccessEntries: (
  config: EKSPaginationConfiguration,
  input: ListAccessEntriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccessEntriesCommandOutput, NonNullable<ListAccessEntriesCommandOutput["accessEntries"]>[number]> = createPaginator<
  EKSPaginationConfiguration,
  ListAccessEntriesCommandInput,
  ListAccessEntriesCommandOutput,
  NonNullable<ListAccessEntriesCommandOutput["accessEntries"]>[number]
>(EKSClient, ListAccessEntriesCommand, "nextToken", "nextToken", "maxResults", "accessEntries");
