// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListBrowserProfilesCommand,
  ListBrowserProfilesCommandInput,
  ListBrowserProfilesCommandOutput,
} from "../commands/ListBrowserProfilesCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBrowserProfiles: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListBrowserProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBrowserProfilesCommandOutput, NonNullable<ListBrowserProfilesCommandOutput["profileSummaries"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListBrowserProfilesCommandInput,
  ListBrowserProfilesCommandOutput,
  NonNullable<ListBrowserProfilesCommandOutput["profileSummaries"]>[number]
>(BedrockAgentCoreControlClient, ListBrowserProfilesCommand, "nextToken", "nextToken", "maxResults", "profileSummaries");
