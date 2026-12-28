// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListBuildsCommand, ListBuildsCommandInput, ListBuildsCommandOutput } from "../commands/ListBuildsCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBuilds: (
  config: GameLiftPaginationConfiguration,
  input: ListBuildsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBuildsCommandOutput, NonNullable<ListBuildsCommandOutput["Builds"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  ListBuildsCommandInput,
  ListBuildsCommandOutput,
  NonNullable<ListBuildsCommandOutput["Builds"]>[number]
>(GameLiftClient, ListBuildsCommand, "NextToken", "NextToken", "Limit", "Builds");
