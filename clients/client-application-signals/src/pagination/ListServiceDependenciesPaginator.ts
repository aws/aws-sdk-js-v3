// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationSignalsClient } from "../ApplicationSignalsClient";
import {
  ListServiceDependenciesCommand,
  ListServiceDependenciesCommandInput,
  ListServiceDependenciesCommandOutput,
} from "../commands/ListServiceDependenciesCommand";
import type { ApplicationSignalsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServiceDependencies: (
  config: ApplicationSignalsPaginationConfiguration,
  input: ListServiceDependenciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServiceDependenciesCommandOutput, NonNullable<ListServiceDependenciesCommandOutput["ServiceDependencies"]>[number]> = createPaginator<
  ApplicationSignalsPaginationConfiguration,
  ListServiceDependenciesCommandInput,
  ListServiceDependenciesCommandOutput,
  NonNullable<ListServiceDependenciesCommandOutput["ServiceDependencies"]>[number]
>(ApplicationSignalsClient, ListServiceDependenciesCommand, "NextToken", "NextToken", "MaxResults", "ServiceDependencies");
