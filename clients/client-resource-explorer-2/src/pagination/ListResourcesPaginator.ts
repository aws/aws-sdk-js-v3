// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourcesCommand,
  ListResourcesCommandInput,
  ListResourcesCommandOutput,
} from "../commands/ListResourcesCommand";
import { ResourceExplorer2Client } from "../ResourceExplorer2Client";
import type { ResourceExplorer2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResources: (
  config: ResourceExplorer2PaginationConfiguration,
  input: ListResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourcesCommandOutput, NonNullable<ListResourcesCommandOutput["Resources"]>[number]> = createPaginator<
  ResourceExplorer2PaginationConfiguration,
  ListResourcesCommandInput,
  ListResourcesCommandOutput,
  NonNullable<ListResourcesCommandOutput["Resources"]>[number]
>(ResourceExplorer2Client, ListResourcesCommand, "NextToken", "NextToken", "MaxResults", "Resources");
