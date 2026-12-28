// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockDataAutomationClient } from "../BedrockDataAutomationClient";
import {
  ListDataAutomationLibraryEntitiesCommand,
  ListDataAutomationLibraryEntitiesCommandInput,
  ListDataAutomationLibraryEntitiesCommandOutput,
} from "../commands/ListDataAutomationLibraryEntitiesCommand";
import type { BedrockDataAutomationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataAutomationLibraryEntities: (
  config: BedrockDataAutomationPaginationConfiguration,
  input: ListDataAutomationLibraryEntitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataAutomationLibraryEntitiesCommandOutput, NonNullable<ListDataAutomationLibraryEntitiesCommandOutput["entities"]>[number]> = createPaginator<
  BedrockDataAutomationPaginationConfiguration,
  ListDataAutomationLibraryEntitiesCommandInput,
  ListDataAutomationLibraryEntitiesCommandOutput,
  NonNullable<ListDataAutomationLibraryEntitiesCommandOutput["entities"]>[number]
>(BedrockDataAutomationClient, ListDataAutomationLibraryEntitiesCommand, "nextToken", "nextToken", "maxResults", "entities");
