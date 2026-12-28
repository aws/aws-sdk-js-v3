// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListAliasesCommand, ListAliasesCommandInput, ListAliasesCommandOutput } from "../commands/ListAliasesCommand";
import { LambdaClient } from "../LambdaClient";
import type { LambdaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAliases: (
  config: LambdaPaginationConfiguration,
  input: ListAliasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAliasesCommandOutput, NonNullable<ListAliasesCommandOutput["Aliases"]>[number]> = createPaginator<
  LambdaPaginationConfiguration,
  ListAliasesCommandInput,
  ListAliasesCommandOutput,
  NonNullable<ListAliasesCommandOutput["Aliases"]>[number]
>(LambdaClient, ListAliasesCommand, "Marker", "NextMarker", "MaxItems", "Aliases");
