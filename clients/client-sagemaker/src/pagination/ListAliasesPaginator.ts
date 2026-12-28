// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListAliasesCommand, ListAliasesCommandInput, ListAliasesCommandOutput } from "../commands/ListAliasesCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAliases: (
  config: SageMakerPaginationConfiguration,
  input: ListAliasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAliasesCommandOutput, NonNullable<ListAliasesCommandOutput["SageMakerImageVersionAliases"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListAliasesCommandInput,
  ListAliasesCommandOutput,
  NonNullable<ListAliasesCommandOutput["SageMakerImageVersionAliases"]>[number]
>(SageMakerClient, ListAliasesCommand, "NextToken", "NextToken", "MaxResults", "SageMakerImageVersionAliases");
