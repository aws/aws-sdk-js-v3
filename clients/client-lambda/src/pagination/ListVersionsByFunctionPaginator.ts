// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListVersionsByFunctionCommand,
  ListVersionsByFunctionCommandInput,
  ListVersionsByFunctionCommandOutput,
} from "../commands/ListVersionsByFunctionCommand";
import { LambdaClient } from "../LambdaClient";
import type { LambdaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVersionsByFunction: (
  config: LambdaPaginationConfiguration,
  input: ListVersionsByFunctionCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVersionsByFunctionCommandOutput, NonNullable<ListVersionsByFunctionCommandOutput["Versions"]>[number]> = createPaginator<
  LambdaPaginationConfiguration,
  ListVersionsByFunctionCommandInput,
  ListVersionsByFunctionCommandOutput,
  NonNullable<ListVersionsByFunctionCommandOutput["Versions"]>[number]
>(LambdaClient, ListVersionsByFunctionCommand, "Marker", "NextMarker", "MaxItems", "Versions");
