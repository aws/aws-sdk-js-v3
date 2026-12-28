// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetResourcesCommand,
  GetResourcesCommandInput,
  GetResourcesCommandOutput,
} from "../commands/GetResourcesCommand";
import { ResourceGroupsTaggingAPIClient } from "../ResourceGroupsTaggingAPIClient";
import type { ResourceGroupsTaggingAPIPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetResources: (
  config: ResourceGroupsTaggingAPIPaginationConfiguration,
  input: GetResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetResourcesCommandOutput, NonNullable<GetResourcesCommandOutput["ResourceTagMappingList"]>[number]> = createPaginator<
  ResourceGroupsTaggingAPIPaginationConfiguration,
  GetResourcesCommandInput,
  GetResourcesCommandOutput,
  NonNullable<GetResourcesCommandOutput["ResourceTagMappingList"]>[number]
>(ResourceGroupsTaggingAPIClient, GetResourcesCommand, "PaginationToken", "PaginationToken", "ResourcesPerPage", "ResourceTagMappingList");
