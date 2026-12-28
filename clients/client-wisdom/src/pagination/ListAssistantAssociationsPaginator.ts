// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssistantAssociationsCommand,
  ListAssistantAssociationsCommandInput,
  ListAssistantAssociationsCommandOutput,
} from "../commands/ListAssistantAssociationsCommand";
import { WisdomClient } from "../WisdomClient";
import type { WisdomPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssistantAssociations: (
  config: WisdomPaginationConfiguration,
  input: ListAssistantAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssistantAssociationsCommandOutput, NonNullable<ListAssistantAssociationsCommandOutput["assistantAssociationSummaries"]>[number]> = createPaginator<
  WisdomPaginationConfiguration,
  ListAssistantAssociationsCommandInput,
  ListAssistantAssociationsCommandOutput,
  NonNullable<ListAssistantAssociationsCommandOutput["assistantAssociationSummaries"]>[number]
>(WisdomClient, ListAssistantAssociationsCommand, "nextToken", "nextToken", "maxResults", "assistantAssociationSummaries");
