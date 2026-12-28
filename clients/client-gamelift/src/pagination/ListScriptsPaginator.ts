// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListScriptsCommand, ListScriptsCommandInput, ListScriptsCommandOutput } from "../commands/ListScriptsCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListScripts: (
  config: GameLiftPaginationConfiguration,
  input: ListScriptsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListScriptsCommandOutput, NonNullable<ListScriptsCommandOutput["Scripts"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  ListScriptsCommandInput,
  ListScriptsCommandOutput,
  NonNullable<ListScriptsCommandOutput["Scripts"]>[number]
>(GameLiftClient, ListScriptsCommand, "NextToken", "NextToken", "Limit", "Scripts");
