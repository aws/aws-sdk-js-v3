// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFunctionVersionsByCapacityProviderCommand,
  ListFunctionVersionsByCapacityProviderCommandInput,
  ListFunctionVersionsByCapacityProviderCommandOutput,
} from "../commands/ListFunctionVersionsByCapacityProviderCommand";
import { LambdaClient } from "../LambdaClient";
import type { LambdaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFunctionVersionsByCapacityProvider: (
  config: LambdaPaginationConfiguration,
  input: ListFunctionVersionsByCapacityProviderCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFunctionVersionsByCapacityProviderCommandOutput, NonNullable<ListFunctionVersionsByCapacityProviderCommandOutput["FunctionVersions"]>[number]> = createPaginator<
  LambdaPaginationConfiguration,
  ListFunctionVersionsByCapacityProviderCommandInput,
  ListFunctionVersionsByCapacityProviderCommandOutput,
  NonNullable<ListFunctionVersionsByCapacityProviderCommandOutput["FunctionVersions"]>[number]
>(LambdaClient, ListFunctionVersionsByCapacityProviderCommand, "Marker", "NextMarker", "MaxItems", "FunctionVersions");
