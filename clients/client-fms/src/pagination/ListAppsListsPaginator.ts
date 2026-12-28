// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAppsListsCommand,
  ListAppsListsCommandInput,
  ListAppsListsCommandOutput,
} from "../commands/ListAppsListsCommand";
import { FMSClient } from "../FMSClient";
import type { FMSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAppsLists: (
  config: FMSPaginationConfiguration,
  input: ListAppsListsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAppsListsCommandOutput, NonNullable<ListAppsListsCommandOutput["AppsLists"]>[number]> = createPaginator<
  FMSPaginationConfiguration,
  ListAppsListsCommandInput,
  ListAppsListsCommandOutput,
  NonNullable<ListAppsListsCommandOutput["AppsLists"]>[number]
>(FMSClient, ListAppsListsCommand, "NextToken", "NextToken", "MaxResults", "AppsLists");
