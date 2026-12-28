// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListVpcConnectionsCommand,
  ListVpcConnectionsCommandInput,
  ListVpcConnectionsCommandOutput,
} from "../commands/ListVpcConnectionsCommand";
import { KafkaClient } from "../KafkaClient";
import type { KafkaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVpcConnections: (
  config: KafkaPaginationConfiguration,
  input: ListVpcConnectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVpcConnectionsCommandOutput, NonNullable<ListVpcConnectionsCommandOutput["VpcConnections"]>[number]> = createPaginator<
  KafkaPaginationConfiguration,
  ListVpcConnectionsCommandInput,
  ListVpcConnectionsCommandOutput,
  NonNullable<ListVpcConnectionsCommandOutput["VpcConnections"]>[number]
>(KafkaClient, ListVpcConnectionsCommand, "NextToken", "NextToken", "MaxResults", "VpcConnections");
