// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListTopicsCommand, ListTopicsCommandInput, ListTopicsCommandOutput } from "../commands/ListTopicsCommand";
import { SNSClient } from "../SNSClient";
import type { SNSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTopics: (
  config: SNSPaginationConfiguration,
  input: ListTopicsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTopicsCommandOutput, NonNullable<ListTopicsCommandOutput["Topics"]>[number]> = createPaginator<
  SNSPaginationConfiguration,
  ListTopicsCommandInput,
  ListTopicsCommandOutput,
  NonNullable<ListTopicsCommandOutput["Topics"]>[number]
>(SNSClient, ListTopicsCommand, "NextToken", "NextToken", "", "Topics");
