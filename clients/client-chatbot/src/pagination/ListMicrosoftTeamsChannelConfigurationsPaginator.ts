// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ChatbotClient } from "../ChatbotClient";
import {
  ListMicrosoftTeamsChannelConfigurationsCommand,
  ListMicrosoftTeamsChannelConfigurationsCommandInput,
  ListMicrosoftTeamsChannelConfigurationsCommandOutput,
} from "../commands/ListMicrosoftTeamsChannelConfigurationsCommand";
import type { ChatbotPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMicrosoftTeamsChannelConfigurations: (
  config: ChatbotPaginationConfiguration,
  input: ListMicrosoftTeamsChannelConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMicrosoftTeamsChannelConfigurationsCommandOutput, NonNullable<ListMicrosoftTeamsChannelConfigurationsCommandOutput["TeamChannelConfigurations"]>[number]> = createPaginator<
  ChatbotPaginationConfiguration,
  ListMicrosoftTeamsChannelConfigurationsCommandInput,
  ListMicrosoftTeamsChannelConfigurationsCommandOutput,
  NonNullable<ListMicrosoftTeamsChannelConfigurationsCommandOutput["TeamChannelConfigurations"]>[number]
>(ChatbotClient, ListMicrosoftTeamsChannelConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "TeamChannelConfigurations");
