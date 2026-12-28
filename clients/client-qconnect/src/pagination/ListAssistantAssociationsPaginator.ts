// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssistantAssociationsCommand,
  ListAssistantAssociationsCommandInput,
  ListAssistantAssociationsCommandOutput,
} from "../commands/ListAssistantAssociationsCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssistantAssociations: (
  config: QConnectPaginationConfiguration,
  input: ListAssistantAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssistantAssociationsCommandOutput, NonNullable<ListAssistantAssociationsCommandOutput["assistantAssociationSummaries"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  ListAssistantAssociationsCommandInput,
  ListAssistantAssociationsCommandOutput,
  NonNullable<ListAssistantAssociationsCommandOutput["assistantAssociationSummaries"]>[number]
>(QConnectClient, ListAssistantAssociationsCommand, "nextToken", "nextToken", "maxResults", "assistantAssociationSummaries");
