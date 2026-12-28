// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListPaymentConnectorsCommand,
  ListPaymentConnectorsCommandInput,
  ListPaymentConnectorsCommandOutput,
} from "../commands/ListPaymentConnectorsCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPaymentConnectors: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListPaymentConnectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPaymentConnectorsCommandOutput, NonNullable<ListPaymentConnectorsCommandOutput["paymentConnectors"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListPaymentConnectorsCommandInput,
  ListPaymentConnectorsCommandOutput,
  NonNullable<ListPaymentConnectorsCommandOutput["paymentConnectors"]>[number]
>(BedrockAgentCoreControlClient, ListPaymentConnectorsCommand, "nextToken", "nextToken", "maxResults", "paymentConnectors");
