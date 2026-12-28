// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConfigurationsCommand,
  ListConfigurationsCommandInput,
  ListConfigurationsCommandOutput,
} from "../commands/ListConfigurationsCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConfigurations: (
  config: OmicsPaginationConfiguration,
  input: ListConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConfigurationsCommandOutput, NonNullable<ListConfigurationsCommandOutput["items"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListConfigurationsCommandInput,
  ListConfigurationsCommandOutput,
  NonNullable<ListConfigurationsCommandOutput["items"]>[number]
>(OmicsClient, ListConfigurationsCommand, "startingToken", "nextToken", "maxResults", "items");
