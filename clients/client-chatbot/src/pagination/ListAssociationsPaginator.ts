// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ChatbotClient } from "../ChatbotClient";
import {
  ListAssociationsCommand,
  ListAssociationsCommandInput,
  ListAssociationsCommandOutput,
} from "../commands/ListAssociationsCommand";
import type { ChatbotPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssociations: (
  config: ChatbotPaginationConfiguration,
  input: ListAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssociationsCommandOutput, NonNullable<ListAssociationsCommandOutput["Associations"]>[number]> = createPaginator<
  ChatbotPaginationConfiguration,
  ListAssociationsCommandInput,
  ListAssociationsCommandOutput,
  NonNullable<ListAssociationsCommandOutput["Associations"]>[number]
>(ChatbotClient, ListAssociationsCommand, "NextToken", "NextToken", "MaxResults", "Associations");
