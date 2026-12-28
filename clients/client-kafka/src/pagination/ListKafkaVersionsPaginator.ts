// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListKafkaVersionsCommand,
  ListKafkaVersionsCommandInput,
  ListKafkaVersionsCommandOutput,
} from "../commands/ListKafkaVersionsCommand";
import { KafkaClient } from "../KafkaClient";
import type { KafkaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListKafkaVersions: (
  config: KafkaPaginationConfiguration,
  input: ListKafkaVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListKafkaVersionsCommandOutput, NonNullable<ListKafkaVersionsCommandOutput["KafkaVersions"]>[number]> = createPaginator<
  KafkaPaginationConfiguration,
  ListKafkaVersionsCommandInput,
  ListKafkaVersionsCommandOutput,
  NonNullable<ListKafkaVersionsCommandOutput["KafkaVersions"]>[number]
>(KafkaClient, ListKafkaVersionsCommand, "NextToken", "NextToken", "MaxResults", "KafkaVersions");
