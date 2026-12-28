// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListStreamUrlsCommand,
  ListStreamUrlsCommandInput,
  ListStreamUrlsCommandOutput,
} from "../commands/ListStreamUrlsCommand";
import { GameLiftStreamsClient } from "../GameLiftStreamsClient";
import type { GameLiftStreamsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStreamUrls: (
  config: GameLiftStreamsPaginationConfiguration,
  input: ListStreamUrlsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStreamUrlsCommandOutput, NonNullable<ListStreamUrlsCommandOutput["Items"]>[number]> = createPaginator<
  GameLiftStreamsPaginationConfiguration,
  ListStreamUrlsCommandInput,
  ListStreamUrlsCommandOutput,
  NonNullable<ListStreamUrlsCommandOutput["Items"]>[number]
>(GameLiftStreamsClient, ListStreamUrlsCommand, "NextToken", "NextToken", "MaxResults", "Items");
