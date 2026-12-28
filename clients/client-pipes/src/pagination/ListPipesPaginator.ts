// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListPipesCommand, ListPipesCommandInput, ListPipesCommandOutput } from "../commands/ListPipesCommand";
import { PipesClient } from "../PipesClient";
import type { PipesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPipes: (
  config: PipesPaginationConfiguration,
  input: ListPipesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPipesCommandOutput, NonNullable<ListPipesCommandOutput["Pipes"]>[number]> = createPaginator<
  PipesPaginationConfiguration,
  ListPipesCommandInput,
  ListPipesCommandOutput,
  NonNullable<ListPipesCommandOutput["Pipes"]>[number]
>(PipesClient, ListPipesCommand, "NextToken", "NextToken", "Limit", "Pipes");
