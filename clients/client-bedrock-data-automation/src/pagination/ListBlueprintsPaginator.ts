// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockDataAutomationClient } from "../BedrockDataAutomationClient";
import {
  ListBlueprintsCommand,
  ListBlueprintsCommandInput,
  ListBlueprintsCommandOutput,
} from "../commands/ListBlueprintsCommand";
import type { BedrockDataAutomationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBlueprints: (
  config: BedrockDataAutomationPaginationConfiguration,
  input: ListBlueprintsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBlueprintsCommandOutput, NonNullable<ListBlueprintsCommandOutput["blueprints"]>[number]> = createPaginator<
  BedrockDataAutomationPaginationConfiguration,
  ListBlueprintsCommandInput,
  ListBlueprintsCommandOutput,
  NonNullable<ListBlueprintsCommandOutput["blueprints"]>[number]
>(BedrockDataAutomationClient, ListBlueprintsCommand, "nextToken", "nextToken", "maxResults", "blueprints");
