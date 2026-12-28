// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFunctionsCommand,
  ListFunctionsCommandInput,
  ListFunctionsCommandOutput,
} from "../commands/ListFunctionsCommand";
import { LambdaClient } from "../LambdaClient";
import type { LambdaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFunctions: (
  config: LambdaPaginationConfiguration,
  input: ListFunctionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFunctionsCommandOutput, NonNullable<ListFunctionsCommandOutput["Functions"]>[number]> = createPaginator<
  LambdaPaginationConfiguration,
  ListFunctionsCommandInput,
  ListFunctionsCommandOutput,
  NonNullable<ListFunctionsCommandOutput["Functions"]>[number]
>(LambdaClient, ListFunctionsCommand, "Marker", "NextMarker", "MaxItems", "Functions");
