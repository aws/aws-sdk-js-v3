// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListViewVersionsCommand,
  ListViewVersionsCommandInput,
  ListViewVersionsCommandOutput,
} from "../commands/ListViewVersionsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListViewVersions: (
  config: ConnectPaginationConfiguration,
  input: ListViewVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListViewVersionsCommandOutput, NonNullable<ListViewVersionsCommandOutput["ViewVersionSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListViewVersionsCommandInput,
  ListViewVersionsCommandOutput,
  NonNullable<ListViewVersionsCommandOutput["ViewVersionSummaryList"]>[number]
>(ConnectClient, ListViewVersionsCommand, "NextToken", "NextToken", "MaxResults", "ViewVersionSummaryList");
