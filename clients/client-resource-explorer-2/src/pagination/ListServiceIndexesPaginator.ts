// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListServiceIndexesCommand,
  ListServiceIndexesCommandInput,
  ListServiceIndexesCommandOutput,
} from "../commands/ListServiceIndexesCommand";
import { ResourceExplorer2Client } from "../ResourceExplorer2Client";
import type { ResourceExplorer2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServiceIndexes: (
  config: ResourceExplorer2PaginationConfiguration,
  input: ListServiceIndexesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServiceIndexesCommandOutput, NonNullable<ListServiceIndexesCommandOutput["Indexes"]>[number]> = createPaginator<
  ResourceExplorer2PaginationConfiguration,
  ListServiceIndexesCommandInput,
  ListServiceIndexesCommandOutput,
  NonNullable<ListServiceIndexesCommandOutput["Indexes"]>[number]
>(ResourceExplorer2Client, ListServiceIndexesCommand, "NextToken", "NextToken", "MaxResults", "Indexes");
