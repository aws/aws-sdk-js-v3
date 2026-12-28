// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFunctionsByCodeSigningConfigCommand,
  ListFunctionsByCodeSigningConfigCommandInput,
  ListFunctionsByCodeSigningConfigCommandOutput,
} from "../commands/ListFunctionsByCodeSigningConfigCommand";
import { LambdaClient } from "../LambdaClient";
import type { LambdaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFunctionsByCodeSigningConfig: (
  config: LambdaPaginationConfiguration,
  input: ListFunctionsByCodeSigningConfigCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFunctionsByCodeSigningConfigCommandOutput, NonNullable<ListFunctionsByCodeSigningConfigCommandOutput["FunctionArns"]>[number]> = createPaginator<
  LambdaPaginationConfiguration,
  ListFunctionsByCodeSigningConfigCommandInput,
  ListFunctionsByCodeSigningConfigCommandOutput,
  NonNullable<ListFunctionsByCodeSigningConfigCommandOutput["FunctionArns"]>[number]
>(LambdaClient, ListFunctionsByCodeSigningConfigCommand, "Marker", "NextMarker", "MaxItems", "FunctionArns");
