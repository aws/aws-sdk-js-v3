// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourceSynchronizationStatusesCommand,
  ListResourceSynchronizationStatusesCommandInput,
  ListResourceSynchronizationStatusesCommandOutput,
} from "../commands/ListResourceSynchronizationStatusesCommand";
import { NetworkSecurityManagerClient } from "../NetworkSecurityManagerClient";
import type { NetworkSecurityManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceSynchronizationStatuses: (
  config: NetworkSecurityManagerPaginationConfiguration,
  input: ListResourceSynchronizationStatusesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceSynchronizationStatusesCommandOutput, NonNullable<ListResourceSynchronizationStatusesCommandOutput["resourceSynchronizationStatuses"]>[number]> = createPaginator<
  NetworkSecurityManagerPaginationConfiguration,
  ListResourceSynchronizationStatusesCommandInput,
  ListResourceSynchronizationStatusesCommandOutput,
  NonNullable<ListResourceSynchronizationStatusesCommandOutput["resourceSynchronizationStatuses"]>[number]
>(NetworkSecurityManagerClient, ListResourceSynchronizationStatusesCommand, "nextToken", "nextToken", "maxResults", "resourceSynchronizationStatuses");
