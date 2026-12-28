// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListPaymentManagersCommand,
  ListPaymentManagersCommandInput,
  ListPaymentManagersCommandOutput,
} from "../commands/ListPaymentManagersCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPaymentManagers: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListPaymentManagersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPaymentManagersCommandOutput, NonNullable<ListPaymentManagersCommandOutput["paymentManagers"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListPaymentManagersCommandInput,
  ListPaymentManagersCommandOutput,
  NonNullable<ListPaymentManagersCommandOutput["paymentManagers"]>[number]
>(BedrockAgentCoreControlClient, ListPaymentManagersCommand, "nextToken", "nextToken", "maxResults", "paymentManagers");
