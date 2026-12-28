// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOperationEventsCommand,
  ListOperationEventsCommandInput,
  ListOperationEventsCommandOutput,
} from "../commands/ListOperationEventsCommand";
import { SsmSapClient } from "../SsmSapClient";
import type { SsmSapPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOperationEvents: (
  config: SsmSapPaginationConfiguration,
  input: ListOperationEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOperationEventsCommandOutput, NonNullable<ListOperationEventsCommandOutput["OperationEvents"]>[number]> = createPaginator<
  SsmSapPaginationConfiguration,
  ListOperationEventsCommandInput,
  ListOperationEventsCommandOutput,
  NonNullable<ListOperationEventsCommandOutput["OperationEvents"]>[number]
>(SsmSapClient, ListOperationEventsCommand, "NextToken", "NextToken", "MaxResults", "OperationEvents");
