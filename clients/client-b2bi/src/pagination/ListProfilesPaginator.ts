// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { B2biClient } from "../B2biClient";
import {
  ListProfilesCommand,
  ListProfilesCommandInput,
  ListProfilesCommandOutput,
} from "../commands/ListProfilesCommand";
import type { B2biPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProfiles: (
  config: B2biPaginationConfiguration,
  input: ListProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProfilesCommandOutput, NonNullable<ListProfilesCommandOutput["profiles"]>[number]> = createPaginator<
  B2biPaginationConfiguration,
  ListProfilesCommandInput,
  ListProfilesCommandOutput,
  NonNullable<ListProfilesCommandOutput["profiles"]>[number]
>(B2biClient, ListProfilesCommand, "nextToken", "nextToken", "maxResults", "profiles");
