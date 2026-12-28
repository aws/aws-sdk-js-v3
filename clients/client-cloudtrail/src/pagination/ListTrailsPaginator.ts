// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudTrailClient } from "../CloudTrailClient";
import { ListTrailsCommand, ListTrailsCommandInput, ListTrailsCommandOutput } from "../commands/ListTrailsCommand";
import type { CloudTrailPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTrails: (
  config: CloudTrailPaginationConfiguration,
  input: ListTrailsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTrailsCommandOutput, NonNullable<ListTrailsCommandOutput["Trails"]>[number]> = createPaginator<
  CloudTrailPaginationConfiguration,
  ListTrailsCommandInput,
  ListTrailsCommandOutput,
  NonNullable<ListTrailsCommandOutput["Trails"]>[number]
>(CloudTrailClient, ListTrailsCommand, "NextToken", "NextToken", "", "Trails");
