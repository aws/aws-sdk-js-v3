// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListStreamSessionsCommand,
  ListStreamSessionsCommandInput,
  ListStreamSessionsCommandOutput,
} from "../commands/ListStreamSessionsCommand";
import { GameLiftStreamsClient } from "../GameLiftStreamsClient";
import type { GameLiftStreamsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStreamSessions: (
  config: GameLiftStreamsPaginationConfiguration,
  input: ListStreamSessionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStreamSessionsCommandOutput, NonNullable<ListStreamSessionsCommandOutput["Items"]>[number]> = createPaginator<
  GameLiftStreamsPaginationConfiguration,
  ListStreamSessionsCommandInput,
  ListStreamSessionsCommandOutput,
  NonNullable<ListStreamSessionsCommandOutput["Items"]>[number]
>(GameLiftStreamsClient, ListStreamSessionsCommand, "NextToken", "NextToken", "MaxResults", "Items");
