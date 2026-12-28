// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListCasesCommand, ListCasesCommandInput, ListCasesCommandOutput } from "../commands/ListCasesCommand";
import { SecurityIRClient } from "../SecurityIRClient";
import type { SecurityIRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCases: (
  config: SecurityIRPaginationConfiguration,
  input: ListCasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCasesCommandOutput, NonNullable<ListCasesCommandOutput["items"]>[number]> = createPaginator<
  SecurityIRPaginationConfiguration,
  ListCasesCommandInput,
  ListCasesCommandOutput,
  NonNullable<ListCasesCommandOutput["items"]>[number]
>(SecurityIRClient, ListCasesCommand, "nextToken", "nextToken", "maxResults", "items");
