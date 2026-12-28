// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListUsageProfilesCommand,
  ListUsageProfilesCommandInput,
  ListUsageProfilesCommandOutput,
} from "../commands/ListUsageProfilesCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUsageProfiles: (
  config: GluePaginationConfiguration,
  input: ListUsageProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUsageProfilesCommandOutput, NonNullable<ListUsageProfilesCommandOutput["Profiles"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  ListUsageProfilesCommandInput,
  ListUsageProfilesCommandOutput,
  NonNullable<ListUsageProfilesCommandOutput["Profiles"]>[number]
>(GlueClient, ListUsageProfilesCommand, "NextToken", "NextToken", "MaxResults", "Profiles");
