// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContainerFleetsCommand,
  ListContainerFleetsCommandInput,
  ListContainerFleetsCommandOutput,
} from "../commands/ListContainerFleetsCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContainerFleets: (
  config: GameLiftPaginationConfiguration,
  input: ListContainerFleetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContainerFleetsCommandOutput, NonNullable<ListContainerFleetsCommandOutput["ContainerFleets"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  ListContainerFleetsCommandInput,
  ListContainerFleetsCommandOutput,
  NonNullable<ListContainerFleetsCommandOutput["ContainerFleets"]>[number]
>(GameLiftClient, ListContainerFleetsCommand, "NextToken", "NextToken", "Limit", "ContainerFleets");
