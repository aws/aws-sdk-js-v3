// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListUltraServersByReservedCapacityCommand,
  ListUltraServersByReservedCapacityCommandInput,
  ListUltraServersByReservedCapacityCommandOutput,
} from "../commands/ListUltraServersByReservedCapacityCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUltraServersByReservedCapacity: (
  config: SageMakerPaginationConfiguration,
  input: ListUltraServersByReservedCapacityCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUltraServersByReservedCapacityCommandOutput, NonNullable<ListUltraServersByReservedCapacityCommandOutput["UltraServers"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListUltraServersByReservedCapacityCommandInput,
  ListUltraServersByReservedCapacityCommandOutput,
  NonNullable<ListUltraServersByReservedCapacityCommandOutput["UltraServers"]>[number]
>(SageMakerClient, ListUltraServersByReservedCapacityCommand, "NextToken", "NextToken", "MaxResults", "UltraServers");
