// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSupportedResourceTypesCommand,
  ListSupportedResourceTypesCommandInput,
  ListSupportedResourceTypesCommandOutput,
} from "../commands/ListSupportedResourceTypesCommand";
import { ResourceExplorer2Client } from "../ResourceExplorer2Client";
import type { ResourceExplorer2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSupportedResourceTypes: (
  config: ResourceExplorer2PaginationConfiguration,
  input: ListSupportedResourceTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSupportedResourceTypesCommandOutput, NonNullable<ListSupportedResourceTypesCommandOutput["ResourceTypes"]>[number]> = createPaginator<
  ResourceExplorer2PaginationConfiguration,
  ListSupportedResourceTypesCommandInput,
  ListSupportedResourceTypesCommandOutput,
  NonNullable<ListSupportedResourceTypesCommandOutput["ResourceTypes"]>[number]
>(ResourceExplorer2Client, ListSupportedResourceTypesCommand, "NextToken", "NextToken", "MaxResults", "ResourceTypes");
