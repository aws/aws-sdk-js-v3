// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProfilesCommand,
  ListProfilesCommandInput,
  ListProfilesCommandOutput,
} from "../commands/ListProfilesCommand";
import { Route53ProfilesClient } from "../Route53ProfilesClient";
import type { Route53ProfilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProfiles: (
  config: Route53ProfilesPaginationConfiguration,
  input: ListProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProfilesCommandOutput, NonNullable<ListProfilesCommandOutput["ProfileSummaries"]>[number]> = createPaginator<
  Route53ProfilesPaginationConfiguration,
  ListProfilesCommandInput,
  ListProfilesCommandOutput,
  NonNullable<ListProfilesCommandOutput["ProfileSummaries"]>[number]
>(Route53ProfilesClient, ListProfilesCommand, "NextToken", "NextToken", "MaxResults", "ProfileSummaries");
