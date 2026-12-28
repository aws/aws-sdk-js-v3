// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchResourcesCommand,
  SearchResourcesCommandInput,
  SearchResourcesCommandOutput,
} from "../commands/SearchResourcesCommand";
import { ResourceGroupsClient } from "../ResourceGroupsClient";
import type { ResourceGroupsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchResources: (
  config: ResourceGroupsPaginationConfiguration,
  input: SearchResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchResourcesCommandOutput, NonNullable<SearchResourcesCommandOutput["ResourceIdentifiers"]>[number]> = createPaginator<
  ResourceGroupsPaginationConfiguration,
  SearchResourcesCommandInput,
  SearchResourcesCommandOutput,
  NonNullable<SearchResourcesCommandOutput["ResourceIdentifiers"]>[number]
>(ResourceGroupsClient, SearchResourcesCommand, "NextToken", "NextToken", "MaxResults", "ResourceIdentifiers");
