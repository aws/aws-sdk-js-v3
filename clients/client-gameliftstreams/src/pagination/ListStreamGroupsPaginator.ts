// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListStreamGroupsCommand,
  ListStreamGroupsCommandInput,
  ListStreamGroupsCommandOutput,
} from "../commands/ListStreamGroupsCommand";
import { GameLiftStreamsClient } from "../GameLiftStreamsClient";
import type { GameLiftStreamsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStreamGroups: (
  config: GameLiftStreamsPaginationConfiguration,
  input: ListStreamGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStreamGroupsCommandOutput, NonNullable<ListStreamGroupsCommandOutput["Items"]>[number]> = createPaginator<
  GameLiftStreamsPaginationConfiguration,
  ListStreamGroupsCommandInput,
  ListStreamGroupsCommandOutput,
  NonNullable<ListStreamGroupsCommandOutput["Items"]>[number]
>(GameLiftStreamsClient, ListStreamGroupsCommand, "NextToken", "NextToken", "MaxResults", "Items");
