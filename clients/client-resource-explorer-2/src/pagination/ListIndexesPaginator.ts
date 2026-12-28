// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListIndexesCommand, ListIndexesCommandInput, ListIndexesCommandOutput } from "../commands/ListIndexesCommand";
import { ResourceExplorer2Client } from "../ResourceExplorer2Client";
import type { ResourceExplorer2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIndexes: (
  config: ResourceExplorer2PaginationConfiguration,
  input: ListIndexesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIndexesCommandOutput, NonNullable<ListIndexesCommandOutput["Indexes"]>[number]> = createPaginator<
  ResourceExplorer2PaginationConfiguration,
  ListIndexesCommandInput,
  ListIndexesCommandOutput,
  NonNullable<ListIndexesCommandOutput["Indexes"]>[number]
>(ResourceExplorer2Client, ListIndexesCommand, "NextToken", "NextToken", "MaxResults", "Indexes");
