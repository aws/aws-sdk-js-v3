// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListStorageProfilesCommand,
  ListStorageProfilesCommandInput,
  ListStorageProfilesCommandOutput,
} from "../commands/ListStorageProfilesCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStorageProfiles: (
  config: DeadlinePaginationConfiguration,
  input: ListStorageProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStorageProfilesCommandOutput, NonNullable<ListStorageProfilesCommandOutput["storageProfiles"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListStorageProfilesCommandInput,
  ListStorageProfilesCommandOutput,
  NonNullable<ListStorageProfilesCommandOutput["storageProfiles"]>[number]
>(DeadlineClient, ListStorageProfilesCommand, "nextToken", "nextToken", "maxResults", "storageProfiles");
