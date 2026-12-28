// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFunctionEventInvokeConfigsCommand,
  ListFunctionEventInvokeConfigsCommandInput,
  ListFunctionEventInvokeConfigsCommandOutput,
} from "../commands/ListFunctionEventInvokeConfigsCommand";
import { LambdaClient } from "../LambdaClient";
import type { LambdaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFunctionEventInvokeConfigs: (
  config: LambdaPaginationConfiguration,
  input: ListFunctionEventInvokeConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFunctionEventInvokeConfigsCommandOutput, NonNullable<ListFunctionEventInvokeConfigsCommandOutput["FunctionEventInvokeConfigs"]>[number]> = createPaginator<
  LambdaPaginationConfiguration,
  ListFunctionEventInvokeConfigsCommandInput,
  ListFunctionEventInvokeConfigsCommandOutput,
  NonNullable<ListFunctionEventInvokeConfigsCommandOutput["FunctionEventInvokeConfigs"]>[number]
>(LambdaClient, ListFunctionEventInvokeConfigsCommand, "Marker", "NextMarker", "MaxItems", "FunctionEventInvokeConfigs");
