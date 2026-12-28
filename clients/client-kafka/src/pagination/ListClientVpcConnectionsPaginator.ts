// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClientVpcConnectionsCommand,
  ListClientVpcConnectionsCommandInput,
  ListClientVpcConnectionsCommandOutput,
} from "../commands/ListClientVpcConnectionsCommand";
import { KafkaClient } from "../KafkaClient";
import type { KafkaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClientVpcConnections: (
  config: KafkaPaginationConfiguration,
  input: ListClientVpcConnectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClientVpcConnectionsCommandOutput, NonNullable<ListClientVpcConnectionsCommandOutput["ClientVpcConnections"]>[number]> = createPaginator<
  KafkaPaginationConfiguration,
  ListClientVpcConnectionsCommandInput,
  ListClientVpcConnectionsCommandOutput,
  NonNullable<ListClientVpcConnectionsCommandOutput["ClientVpcConnections"]>[number]
>(KafkaClient, ListClientVpcConnectionsCommand, "NextToken", "NextToken", "MaxResults", "ClientVpcConnections");
