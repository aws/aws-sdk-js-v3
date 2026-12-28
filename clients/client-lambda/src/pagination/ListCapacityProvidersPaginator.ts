// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCapacityProvidersCommand,
  ListCapacityProvidersCommandInput,
  ListCapacityProvidersCommandOutput,
} from "../commands/ListCapacityProvidersCommand";
import { LambdaClient } from "../LambdaClient";
import type { LambdaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCapacityProviders: (
  config: LambdaPaginationConfiguration,
  input: ListCapacityProvidersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCapacityProvidersCommandOutput, NonNullable<ListCapacityProvidersCommandOutput["CapacityProviders"]>[number]> = createPaginator<
  LambdaPaginationConfiguration,
  ListCapacityProvidersCommandInput,
  ListCapacityProvidersCommandOutput,
  NonNullable<ListCapacityProvidersCommandOutput["CapacityProviders"]>[number]
>(LambdaClient, ListCapacityProvidersCommand, "Marker", "NextMarker", "MaxItems", "CapacityProviders");
