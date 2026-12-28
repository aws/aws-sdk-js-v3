// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNotebooksCommand,
  ListNotebooksCommandInput,
  ListNotebooksCommandOutput,
} from "../commands/ListNotebooksCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNotebooks: (
  config: DataZonePaginationConfiguration,
  input: ListNotebooksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNotebooksCommandOutput, NonNullable<ListNotebooksCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListNotebooksCommandInput,
  ListNotebooksCommandOutput,
  NonNullable<ListNotebooksCommandOutput["items"]>[number]
>(DataZoneClient, ListNotebooksCommand, "nextToken", "nextToken", "maxResults", "items");
