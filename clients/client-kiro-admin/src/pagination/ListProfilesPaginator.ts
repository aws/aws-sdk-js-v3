// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProfilesCommand,
  ListProfilesCommandInput,
  ListProfilesCommandOutput,
} from "../commands/ListProfilesCommand";
import { KiroAdminClient } from "../KiroAdminClient";
import type { KiroAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProfiles: (
  config: KiroAdminPaginationConfiguration,
  input: ListProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProfilesCommandOutput, NonNullable<ListProfilesCommandOutput["profiles"]>[number]> = createPaginator<
  KiroAdminPaginationConfiguration,
  ListProfilesCommandInput,
  ListProfilesCommandOutput,
  NonNullable<ListProfilesCommandOutput["profiles"]>[number]
>(KiroAdminClient, ListProfilesCommand, "nextToken", "nextToken", "maxResults", "profiles");
