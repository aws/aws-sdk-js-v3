// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListReplicatorsCommand,
  ListReplicatorsCommandInput,
  ListReplicatorsCommandOutput,
} from "../commands/ListReplicatorsCommand";
import { KafkaClient } from "../KafkaClient";
import type { KafkaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReplicators: (
  config: KafkaPaginationConfiguration,
  input: ListReplicatorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReplicatorsCommandOutput, NonNullable<ListReplicatorsCommandOutput["Replicators"]>[number]> = createPaginator<
  KafkaPaginationConfiguration,
  ListReplicatorsCommandInput,
  ListReplicatorsCommandOutput,
  NonNullable<ListReplicatorsCommandOutput["Replicators"]>[number]
>(KafkaClient, ListReplicatorsCommand, "NextToken", "NextToken", "MaxResults", "Replicators");
