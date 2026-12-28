// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockDataAutomationClient } from "../BedrockDataAutomationClient";
import {
  ListDataAutomationLibrariesCommand,
  ListDataAutomationLibrariesCommandInput,
  ListDataAutomationLibrariesCommandOutput,
} from "../commands/ListDataAutomationLibrariesCommand";
import type { BedrockDataAutomationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataAutomationLibraries: (
  config: BedrockDataAutomationPaginationConfiguration,
  input: ListDataAutomationLibrariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataAutomationLibrariesCommandOutput, NonNullable<ListDataAutomationLibrariesCommandOutput["libraries"]>[number]> = createPaginator<
  BedrockDataAutomationPaginationConfiguration,
  ListDataAutomationLibrariesCommandInput,
  ListDataAutomationLibrariesCommandOutput,
  NonNullable<ListDataAutomationLibrariesCommandOutput["libraries"]>[number]
>(BedrockDataAutomationClient, ListDataAutomationLibrariesCommand, "nextToken", "nextToken", "maxResults", "libraries");
