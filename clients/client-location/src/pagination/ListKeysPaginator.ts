// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListKeysCommand, ListKeysCommandInput, ListKeysCommandOutput } from "../commands/ListKeysCommand";
import { LocationClient } from "../LocationClient";
import type { LocationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListKeys: (
  config: LocationPaginationConfiguration,
  input: ListKeysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListKeysCommandOutput, NonNullable<ListKeysCommandOutput["Entries"]>[number]> = createPaginator<
  LocationPaginationConfiguration,
  ListKeysCommandInput,
  ListKeysCommandOutput,
  NonNullable<ListKeysCommandOutput["Entries"]>[number]
>(LocationClient, ListKeysCommand, "NextToken", "NextToken", "MaxResults", "Entries");
