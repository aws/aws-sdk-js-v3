// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContainerGroupDefinitionVersionsCommand,
  ListContainerGroupDefinitionVersionsCommandInput,
  ListContainerGroupDefinitionVersionsCommandOutput,
} from "../commands/ListContainerGroupDefinitionVersionsCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContainerGroupDefinitionVersions: (
  config: GameLiftPaginationConfiguration,
  input: ListContainerGroupDefinitionVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContainerGroupDefinitionVersionsCommandOutput, NonNullable<ListContainerGroupDefinitionVersionsCommandOutput["ContainerGroupDefinitions"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  ListContainerGroupDefinitionVersionsCommandInput,
  ListContainerGroupDefinitionVersionsCommandOutput,
  NonNullable<ListContainerGroupDefinitionVersionsCommandOutput["ContainerGroupDefinitions"]>[number]
>(GameLiftClient, ListContainerGroupDefinitionVersionsCommand, "NextToken", "NextToken", "Limit", "ContainerGroupDefinitions");
