// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListInventoryRelatedResourcesCommandOutput> = createPaginator<
  ACMPaginationConfiguration,
  ListInventoryRelatedResourcesCommandInput,
  ListInventoryRelatedResourcesCommandOutput
>(ACMClient, ListInventoryRelatedResourcesCommand, "NextToken", "NextToken", "MaxResults");
