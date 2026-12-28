// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationSignalsClient } from "../ApplicationSignalsClient";
import {
  ListServicesCommand,
  ListServicesCommandInput,
  ListServicesCommandOutput,
} from "../commands/ListServicesCommand";
import type { ApplicationSignalsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServices: (
  config: ApplicationSignalsPaginationConfiguration,
  input: ListServicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServicesCommandOutput, NonNullable<ListServicesCommandOutput["ServiceSummaries"]>[number]> = createPaginator<
  ApplicationSignalsPaginationConfiguration,
  ListServicesCommandInput,
  ListServicesCommandOutput,
  NonNullable<ListServicesCommandOutput["ServiceSummaries"]>[number]
>(ApplicationSignalsClient, ListServicesCommand, "NextToken", "NextToken", "MaxResults", "ServiceSummaries");
