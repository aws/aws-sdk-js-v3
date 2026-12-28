// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodePipelineClient } from "../CodePipelineClient";
import {
  ListWebhooksCommand,
  ListWebhooksCommandInput,
  ListWebhooksCommandOutput,
} from "../commands/ListWebhooksCommand";
import type { CodePipelinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWebhooks: (
  config: CodePipelinePaginationConfiguration,
  input: ListWebhooksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWebhooksCommandOutput, NonNullable<ListWebhooksCommandOutput["webhooks"]>[number]> = createPaginator<
  CodePipelinePaginationConfiguration,
  ListWebhooksCommandInput,
  ListWebhooksCommandOutput,
  NonNullable<ListWebhooksCommandOutput["webhooks"]>[number]
>(CodePipelineClient, ListWebhooksCommand, "NextToken", "NextToken", "MaxResults", "webhooks");
