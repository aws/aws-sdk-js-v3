// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListServiceFunctionsCommand,
  ListServiceFunctionsCommandInput,
  ListServiceFunctionsCommandOutput,
} from "../commands/ListServiceFunctionsCommand";
import { Resiliencehubv2Client } from "../Resiliencehubv2Client";
import type { Resiliencehubv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServiceFunctions: (
  config: Resiliencehubv2PaginationConfiguration,
  input: ListServiceFunctionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServiceFunctionsCommandOutput, NonNullable<ListServiceFunctionsCommandOutput["serviceFunctions"]>[number]> = createPaginator<
  Resiliencehubv2PaginationConfiguration,
  ListServiceFunctionsCommandInput,
  ListServiceFunctionsCommandOutput,
  NonNullable<ListServiceFunctionsCommandOutput["serviceFunctions"]>[number]
>(Resiliencehubv2Client, ListServiceFunctionsCommand, "nextToken", "nextToken", "maxResults", "serviceFunctions");
