// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationSignalsClient } from "../ApplicationSignalsClient";
import {
  ListServiceOperationsCommand,
  ListServiceOperationsCommandInput,
  ListServiceOperationsCommandOutput,
} from "../commands/ListServiceOperationsCommand";
import type { ApplicationSignalsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServiceOperations: (
  config: ApplicationSignalsPaginationConfiguration,
  input: ListServiceOperationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServiceOperationsCommandOutput, NonNullable<ListServiceOperationsCommandOutput["ServiceOperations"]>[number]> = createPaginator<
  ApplicationSignalsPaginationConfiguration,
  ListServiceOperationsCommandInput,
  ListServiceOperationsCommandOutput,
  NonNullable<ListServiceOperationsCommandOutput["ServiceOperations"]>[number]
>(ApplicationSignalsClient, ListServiceOperationsCommand, "NextToken", "NextToken", "MaxResults", "ServiceOperations");
