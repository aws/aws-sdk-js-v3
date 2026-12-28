// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListNodesCommand, ListNodesCommandInput, ListNodesCommandOutput } from "../commands/ListNodesCommand";
import { KafkaClient } from "../KafkaClient";
import type { KafkaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNodes: (
  config: KafkaPaginationConfiguration,
  input: ListNodesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNodesCommandOutput, NonNullable<ListNodesCommandOutput["NodeInfoList"]>[number]> = createPaginator<
  KafkaPaginationConfiguration,
  ListNodesCommandInput,
  ListNodesCommandOutput,
  NonNullable<ListNodesCommandOutput["NodeInfoList"]>[number]
>(KafkaClient, ListNodesCommand, "NextToken", "NextToken", "MaxResults", "NodeInfoList");
