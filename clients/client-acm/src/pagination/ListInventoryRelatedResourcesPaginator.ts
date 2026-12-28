// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ACMClient } from "../ACMClient";
import {
  ListInventoryRelatedResourcesCommand,
  ListInventoryRelatedResourcesCommandInput,
  ListInventoryRelatedResourcesCommandOutput,
} from "../commands/ListInventoryRelatedResourcesCommand";
import type { ACMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInventoryRelatedResources: (
  config: ACMPaginationConfiguration,
  input: ListInventoryRelatedResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInventoryRelatedResourcesCommandOutput, NonNullable<ListInventoryRelatedResourcesCommandOutput["RelatedResources"]>[number]> = createPaginator<
  ACMPaginationConfiguration,
  ListInventoryRelatedResourcesCommandInput,
  ListInventoryRelatedResourcesCommandOutput,
  NonNullable<ListInventoryRelatedResourcesCommandOutput["RelatedResources"]>[number]
>(ACMClient, ListInventoryRelatedResourcesCommand, "NextToken", "NextToken", "MaxResults", "RelatedResources");
