// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationSignalsClient } from "../ApplicationSignalsClient";
import {
  ListServiceDependentsCommand,
  ListServiceDependentsCommandInput,
  ListServiceDependentsCommandOutput,
} from "../commands/ListServiceDependentsCommand";
import type { ApplicationSignalsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServiceDependents: (
  config: ApplicationSignalsPaginationConfiguration,
  input: ListServiceDependentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServiceDependentsCommandOutput, NonNullable<ListServiceDependentsCommandOutput["ServiceDependents"]>[number]> = createPaginator<
  ApplicationSignalsPaginationConfiguration,
  ListServiceDependentsCommandInput,
  ListServiceDependentsCommandOutput,
  NonNullable<ListServiceDependentsCommandOutput["ServiceDependents"]>[number]
>(ApplicationSignalsClient, ListServiceDependentsCommand, "NextToken", "NextToken", "MaxResults", "ServiceDependents");
