// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConfigurationsCommand,
  ListConfigurationsCommandInput,
  ListConfigurationsCommandOutput,
} from "../commands/ListConfigurationsCommand";
import { KafkaClient } from "../KafkaClient";
import type { KafkaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConfigurations: (
  config: KafkaPaginationConfiguration,
  input: ListConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConfigurationsCommandOutput, NonNullable<ListConfigurationsCommandOutput["Configurations"]>[number]> = createPaginator<
  KafkaPaginationConfiguration,
  ListConfigurationsCommandInput,
  ListConfigurationsCommandOutput,
  NonNullable<ListConfigurationsCommandOutput["Configurations"]>[number]
>(KafkaClient, ListConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "Configurations");
