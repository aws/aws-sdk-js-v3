// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListBrokersCommand, ListBrokersCommandInput, ListBrokersCommandOutput } from "../commands/ListBrokersCommand";
import { MqClient } from "../MqClient";
import type { MqPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBrokers: (
  config: MqPaginationConfiguration,
  input: ListBrokersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBrokersCommandOutput, NonNullable<ListBrokersCommandOutput["BrokerSummaries"]>[number]> = createPaginator<
  MqPaginationConfiguration,
  ListBrokersCommandInput,
  ListBrokersCommandOutput,
  NonNullable<ListBrokersCommandOutput["BrokerSummaries"]>[number]
>(MqClient, ListBrokersCommand, "NextToken", "NextToken", "MaxResults", "BrokerSummaries");
