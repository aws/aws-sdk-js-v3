// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLimitsProfilesCommand,
  ListLimitsProfilesCommandInput,
  ListLimitsProfilesCommandOutput,
} from "../commands/ListLimitsProfilesCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLimitsProfiles: (
  config: QuickSightPaginationConfiguration,
  input: ListLimitsProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLimitsProfilesCommandOutput, NonNullable<ListLimitsProfilesCommandOutput["profiles"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListLimitsProfilesCommandInput,
  ListLimitsProfilesCommandOutput,
  NonNullable<ListLimitsProfilesCommandOutput["profiles"]>[number]
>(QuickSightClient, ListLimitsProfilesCommand, "nextToken", "nextToken", "maxResults", "profiles");
