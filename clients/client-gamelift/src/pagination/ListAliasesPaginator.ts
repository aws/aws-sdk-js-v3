// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListAliasesCommand, ListAliasesCommandInput, ListAliasesCommandOutput } from "../commands/ListAliasesCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAliases: (
  config: GameLiftPaginationConfiguration,
  input: ListAliasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAliasesCommandOutput, NonNullable<ListAliasesCommandOutput["Aliases"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  ListAliasesCommandInput,
  ListAliasesCommandOutput,
  NonNullable<ListAliasesCommandOutput["Aliases"]>[number]
>(GameLiftClient, ListAliasesCommand, "NextToken", "NextToken", "Limit", "Aliases");
