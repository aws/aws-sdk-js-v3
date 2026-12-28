// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAvailabilityConfigurationsCommand,
  ListAvailabilityConfigurationsCommandInput,
  ListAvailabilityConfigurationsCommandOutput,
} from "../commands/ListAvailabilityConfigurationsCommand";
import { WorkMailClient } from "../WorkMailClient";
import type { WorkMailPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAvailabilityConfigurations: (
  config: WorkMailPaginationConfiguration,
  input: ListAvailabilityConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAvailabilityConfigurationsCommandOutput, NonNullable<ListAvailabilityConfigurationsCommandOutput["AvailabilityConfigurations"]>[number]> = createPaginator<
  WorkMailPaginationConfiguration,
  ListAvailabilityConfigurationsCommandInput,
  ListAvailabilityConfigurationsCommandOutput,
  NonNullable<ListAvailabilityConfigurationsCommandOutput["AvailabilityConfigurations"]>[number]
>(WorkMailClient, ListAvailabilityConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "AvailabilityConfigurations");
