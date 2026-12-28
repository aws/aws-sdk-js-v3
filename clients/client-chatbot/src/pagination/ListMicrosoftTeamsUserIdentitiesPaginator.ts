// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ChatbotClient } from "../ChatbotClient";
import {
  ListMicrosoftTeamsUserIdentitiesCommand,
  ListMicrosoftTeamsUserIdentitiesCommandInput,
  ListMicrosoftTeamsUserIdentitiesCommandOutput,
} from "../commands/ListMicrosoftTeamsUserIdentitiesCommand";
import type { ChatbotPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMicrosoftTeamsUserIdentities: (
  config: ChatbotPaginationConfiguration,
  input: ListMicrosoftTeamsUserIdentitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMicrosoftTeamsUserIdentitiesCommandOutput, NonNullable<ListMicrosoftTeamsUserIdentitiesCommandOutput["TeamsUserIdentities"]>[number]> = createPaginator<
  ChatbotPaginationConfiguration,
  ListMicrosoftTeamsUserIdentitiesCommandInput,
  ListMicrosoftTeamsUserIdentitiesCommandOutput,
  NonNullable<ListMicrosoftTeamsUserIdentitiesCommandOutput["TeamsUserIdentities"]>[number]
>(ChatbotClient, ListMicrosoftTeamsUserIdentitiesCommand, "NextToken", "NextToken", "MaxResults", "TeamsUserIdentities");
