// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListStorageProfilesForQueueCommand,
  ListStorageProfilesForQueueCommandInput,
  ListStorageProfilesForQueueCommandOutput,
} from "../commands/ListStorageProfilesForQueueCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStorageProfilesForQueue: (
  config: DeadlinePaginationConfiguration,
  input: ListStorageProfilesForQueueCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStorageProfilesForQueueCommandOutput, NonNullable<ListStorageProfilesForQueueCommandOutput["storageProfiles"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListStorageProfilesForQueueCommandInput,
  ListStorageProfilesForQueueCommandOutput,
  NonNullable<ListStorageProfilesForQueueCommandOutput["storageProfiles"]>[number]
>(DeadlineClient, ListStorageProfilesForQueueCommand, "nextToken", "nextToken", "maxResults", "storageProfiles");
