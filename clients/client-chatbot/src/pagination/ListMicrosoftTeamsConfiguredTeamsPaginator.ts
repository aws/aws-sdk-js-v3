// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ChatbotClient } from "../ChatbotClient";
import {
  ListMicrosoftTeamsConfiguredTeamsCommand,
  ListMicrosoftTeamsConfiguredTeamsCommandInput,
  ListMicrosoftTeamsConfiguredTeamsCommandOutput,
} from "../commands/ListMicrosoftTeamsConfiguredTeamsCommand";
import type { ChatbotPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMicrosoftTeamsConfiguredTeams: (
  config: ChatbotPaginationConfiguration,
  input: ListMicrosoftTeamsConfiguredTeamsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMicrosoftTeamsConfiguredTeamsCommandOutput, NonNullable<ListMicrosoftTeamsConfiguredTeamsCommandOutput["ConfiguredTeams"]>[number]> = createPaginator<
  ChatbotPaginationConfiguration,
  ListMicrosoftTeamsConfiguredTeamsCommandInput,
  ListMicrosoftTeamsConfiguredTeamsCommandOutput,
  NonNullable<ListMicrosoftTeamsConfiguredTeamsCommandOutput["ConfiguredTeams"]>[number]
>(ChatbotClient, ListMicrosoftTeamsConfiguredTeamsCommand, "NextToken", "NextToken", "MaxResults", "ConfiguredTeams");
