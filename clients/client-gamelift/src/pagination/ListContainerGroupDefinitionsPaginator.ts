// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContainerGroupDefinitionsCommand,
  ListContainerGroupDefinitionsCommandInput,
  ListContainerGroupDefinitionsCommandOutput,
} from "../commands/ListContainerGroupDefinitionsCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContainerGroupDefinitions: (
  config: GameLiftPaginationConfiguration,
  input: ListContainerGroupDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContainerGroupDefinitionsCommandOutput, NonNullable<ListContainerGroupDefinitionsCommandOutput["ContainerGroupDefinitions"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  ListContainerGroupDefinitionsCommandInput,
  ListContainerGroupDefinitionsCommandOutput,
  NonNullable<ListContainerGroupDefinitionsCommandOutput["ContainerGroupDefinitions"]>[number]
>(GameLiftClient, ListContainerGroupDefinitionsCommand, "NextToken", "NextToken", "Limit", "ContainerGroupDefinitions");
