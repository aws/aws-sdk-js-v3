// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockDataAutomationClient } from "../BedrockDataAutomationClient";
import {
  ListDataAutomationProjectsCommand,
  ListDataAutomationProjectsCommandInput,
  ListDataAutomationProjectsCommandOutput,
} from "../commands/ListDataAutomationProjectsCommand";
import type { BedrockDataAutomationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataAutomationProjects: (
  config: BedrockDataAutomationPaginationConfiguration,
  input: ListDataAutomationProjectsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataAutomationProjectsCommandOutput, NonNullable<ListDataAutomationProjectsCommandOutput["projects"]>[number]> = createPaginator<
  BedrockDataAutomationPaginationConfiguration,
  ListDataAutomationProjectsCommandInput,
  ListDataAutomationProjectsCommandOutput,
  NonNullable<ListDataAutomationProjectsCommandOutput["projects"]>[number]
>(BedrockDataAutomationClient, ListDataAutomationProjectsCommand, "nextToken", "nextToken", "maxResults", "projects");
