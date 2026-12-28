// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListTopicsCommand, ListTopicsCommandInput, ListTopicsCommandOutput } from "../commands/ListTopicsCommand";
import { KafkaClient } from "../KafkaClient";
import type { KafkaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTopics: (
  config: KafkaPaginationConfiguration,
  input: ListTopicsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTopicsCommandOutput, NonNullable<ListTopicsCommandOutput["Topics"]>[number]> = createPaginator<
  KafkaPaginationConfiguration,
  ListTopicsCommandInput,
  ListTopicsCommandOutput,
  NonNullable<ListTopicsCommandOutput["Topics"]>[number]
>(KafkaClient, ListTopicsCommand, "NextToken", "NextToken", "MaxResults", "Topics");
