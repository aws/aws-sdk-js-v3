// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConfigurationRevisionsCommand,
  ListConfigurationRevisionsCommandInput,
  ListConfigurationRevisionsCommandOutput,
} from "../commands/ListConfigurationRevisionsCommand";
import { KafkaClient } from "../KafkaClient";
import type { KafkaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConfigurationRevisions: (
  config: KafkaPaginationConfiguration,
  input: ListConfigurationRevisionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConfigurationRevisionsCommandOutput, NonNullable<ListConfigurationRevisionsCommandOutput["Revisions"]>[number]> = createPaginator<
  KafkaPaginationConfiguration,
  ListConfigurationRevisionsCommandInput,
  ListConfigurationRevisionsCommandOutput,
  NonNullable<ListConfigurationRevisionsCommandOutput["Revisions"]>[number]
>(KafkaClient, ListConfigurationRevisionsCommand, "NextToken", "NextToken", "MaxResults", "Revisions");
