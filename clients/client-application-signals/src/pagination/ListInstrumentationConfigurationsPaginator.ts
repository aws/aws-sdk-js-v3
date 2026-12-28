// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationSignalsClient } from "../ApplicationSignalsClient";
import {
  ListInstrumentationConfigurationsCommand,
  ListInstrumentationConfigurationsCommandInput,
  ListInstrumentationConfigurationsCommandOutput,
} from "../commands/ListInstrumentationConfigurationsCommand";
import type { ApplicationSignalsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInstrumentationConfigurations: (
  config: ApplicationSignalsPaginationConfiguration,
  input: ListInstrumentationConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInstrumentationConfigurationsCommandOutput, NonNullable<ListInstrumentationConfigurationsCommandOutput["LatestConfigurations"]>[number]> = createPaginator<
  ApplicationSignalsPaginationConfiguration,
  ListInstrumentationConfigurationsCommandInput,
  ListInstrumentationConfigurationsCommandOutput,
  NonNullable<ListInstrumentationConfigurationsCommandOutput["LatestConfigurations"]>[number]
>(ApplicationSignalsClient, ListInstrumentationConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "LatestConfigurations");
