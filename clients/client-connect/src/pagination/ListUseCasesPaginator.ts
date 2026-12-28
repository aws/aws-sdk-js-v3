// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListUseCasesCommand,
  ListUseCasesCommandInput,
  ListUseCasesCommandOutput,
} from "../commands/ListUseCasesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUseCases: (
  config: ConnectPaginationConfiguration,
  input: ListUseCasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUseCasesCommandOutput, NonNullable<ListUseCasesCommandOutput["UseCaseSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListUseCasesCommandInput,
  ListUseCasesCommandOutput,
  NonNullable<ListUseCasesCommandOutput["UseCaseSummaryList"]>[number]
>(ConnectClient, ListUseCasesCommand, "NextToken", "NextToken", "MaxResults", "UseCaseSummaryList");
