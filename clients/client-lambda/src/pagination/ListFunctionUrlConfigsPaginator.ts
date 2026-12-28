// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFunctionUrlConfigsCommand,
  ListFunctionUrlConfigsCommandInput,
  ListFunctionUrlConfigsCommandOutput,
} from "../commands/ListFunctionUrlConfigsCommand";
import { LambdaClient } from "../LambdaClient";
import type { LambdaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFunctionUrlConfigs: (
  config: LambdaPaginationConfiguration,
  input: ListFunctionUrlConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFunctionUrlConfigsCommandOutput, NonNullable<ListFunctionUrlConfigsCommandOutput["FunctionUrlConfigs"]>[number]> = createPaginator<
  LambdaPaginationConfiguration,
  ListFunctionUrlConfigsCommandInput,
  ListFunctionUrlConfigsCommandOutput,
  NonNullable<ListFunctionUrlConfigsCommandOutput["FunctionUrlConfigs"]>[number]
>(LambdaClient, ListFunctionUrlConfigsCommand, "Marker", "NextMarker", "MaxItems", "FunctionUrlConfigs");
