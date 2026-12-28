// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreClient } from "../BedrockAgentCoreClient";
import {
  ListPaymentInstrumentsCommand,
  ListPaymentInstrumentsCommandInput,
  ListPaymentInstrumentsCommandOutput,
} from "../commands/ListPaymentInstrumentsCommand";
import type { BedrockAgentCorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPaymentInstruments: (
  config: BedrockAgentCorePaginationConfiguration,
  input: ListPaymentInstrumentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPaymentInstrumentsCommandOutput, NonNullable<ListPaymentInstrumentsCommandOutput["paymentInstruments"]>[number]> = createPaginator<
  BedrockAgentCorePaginationConfiguration,
  ListPaymentInstrumentsCommandInput,
  ListPaymentInstrumentsCommandOutput,
  NonNullable<ListPaymentInstrumentsCommandOutput["paymentInstruments"]>[number]
>(BedrockAgentCoreClient, ListPaymentInstrumentsCommand, "nextToken", "nextToken", "maxResults", "paymentInstruments");
