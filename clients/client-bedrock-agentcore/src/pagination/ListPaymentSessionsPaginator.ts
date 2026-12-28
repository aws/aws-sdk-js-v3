// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreClient } from "../BedrockAgentCoreClient";
import {
  ListPaymentSessionsCommand,
  ListPaymentSessionsCommandInput,
  ListPaymentSessionsCommandOutput,
} from "../commands/ListPaymentSessionsCommand";
import type { BedrockAgentCorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPaymentSessions: (
  config: BedrockAgentCorePaginationConfiguration,
  input: ListPaymentSessionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPaymentSessionsCommandOutput, NonNullable<ListPaymentSessionsCommandOutput["paymentSessions"]>[number]> = createPaginator<
  BedrockAgentCorePaginationConfiguration,
  ListPaymentSessionsCommandInput,
  ListPaymentSessionsCommandOutput,
  NonNullable<ListPaymentSessionsCommandOutput["paymentSessions"]>[number]
>(BedrockAgentCoreClient, ListPaymentSessionsCommand, "nextToken", "nextToken", "maxResults", "paymentSessions");
