// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListStreamSessionsByAccountCommand,
  ListStreamSessionsByAccountCommandInput,
  ListStreamSessionsByAccountCommandOutput,
} from "../commands/ListStreamSessionsByAccountCommand";
import { GameLiftStreamsClient } from "../GameLiftStreamsClient";
import type { GameLiftStreamsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStreamSessionsByAccount: (
  config: GameLiftStreamsPaginationConfiguration,
  input: ListStreamSessionsByAccountCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStreamSessionsByAccountCommandOutput, NonNullable<ListStreamSessionsByAccountCommandOutput["Items"]>[number]> = createPaginator<
  GameLiftStreamsPaginationConfiguration,
  ListStreamSessionsByAccountCommandInput,
  ListStreamSessionsByAccountCommandOutput,
  NonNullable<ListStreamSessionsByAccountCommandOutput["Items"]>[number]
>(GameLiftStreamsClient, ListStreamSessionsByAccountCommand, "NextToken", "NextToken", "MaxResults", "Items");
