// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAggregateResourceSynchronizationStatusesCommand,
  ListAggregateResourceSynchronizationStatusesCommandInput,
  ListAggregateResourceSynchronizationStatusesCommandOutput,
} from "../commands/ListAggregateResourceSynchronizationStatusesCommand";
import { NetworkSecurityManagerClient } from "../NetworkSecurityManagerClient";
import type { NetworkSecurityManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAggregateResourceSynchronizationStatuses: (
  config: NetworkSecurityManagerPaginationConfiguration,
  input: ListAggregateResourceSynchronizationStatusesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAggregateResourceSynchronizationStatusesCommandOutput, NonNullable<ListAggregateResourceSynchronizationStatusesCommandOutput["resourceSynchronizationStatuses"]>[number]> = createPaginator<
  NetworkSecurityManagerPaginationConfiguration,
  ListAggregateResourceSynchronizationStatusesCommandInput,
  ListAggregateResourceSynchronizationStatusesCommandOutput,
  NonNullable<ListAggregateResourceSynchronizationStatusesCommandOutput["resourceSynchronizationStatuses"]>[number]
>(NetworkSecurityManagerClient, ListAggregateResourceSynchronizationStatusesCommand, "nextToken", "nextToken", "maxResults", "resourceSynchronizationStatuses");
